const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400'
}

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  })
}

function compareVersions(left, right) {
  const parse = value => /^\d+\.\d+\.\d+$/.test(value) ? value.split('.').map(Number) : null
  const a = parse(left)
  const b = parse(right)
  if (!a || !b) throw new Error('Invalid version')
  for (let index = 0; index < 3; index++) {
    if (a[index] !== b[index]) return a[index] > b[index] ? 1 : -1
  }
  return 0
}

async function readManifest(env) {
  const file = await env.GGE_UPDATES.get('stable.json')
  if (!file) throw new Error('Update manifest is not published')
  const manifest = await file.json()
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version) ||
      !/^releases\/[A-Za-z0-9._-]+\.exe$/.test(manifest.fileKey) ||
      !/^[A-Fa-f0-9]{64}$/.test(manifest.sha256) ||
      !Array.isArray(manifest.changelog) || manifest.changelog.length > 30)
    throw new Error('Invalid update manifest')
  return manifest
}

async function verifyLicense(licenseKey, env) {
  if (typeof licenseKey !== 'string' || licenseKey.length < 8 || licenseKey.length > 100) return false
  const url = new URL('https://payhip.com/api/v2/license/verify')
  url.searchParams.set('license_key', licenseKey)
  const response = await fetch(url, {
    headers: { 'product-secret-key': env.PAYHIP_PRODUCT_SECRET },
    signal: AbortSignal.timeout(8000)
  })
  if (!response.ok) return false
  const result = await response.json()
  return result?.data?.enabled === true
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders })
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

    const url = new URL(request.url)
    if (!['/v1/check', '/v1/download'].includes(url.pathname)) return json({ error: 'Not found' }, 404)

    let input
    try {
      if (Number(request.headers.get('content-length') || 0) > 4096) return json({ error: 'Request too large' }, 413)
      input = await request.json()
    } catch {
      return json({ error: 'Invalid request body' }, 400)
    }

    try {
      if (!await verifyLicense(input.licenseKey, env)) return json({ error: 'Invalid or inactive license' }, 403)
      const manifest = await readManifest(env)
      const updateAvailable = compareVersions(manifest.version, String(input.currentVersion || '0.0.0')) > 0

      if (url.pathname === '/v1/check') {
        return json({
          currentVersion: String(input.currentVersion || ''),
          latestVersion: manifest.version,
          updateAvailable,
          changelog: updateAvailable ? manifest.changelog : [],
          sha256: updateAvailable ? manifest.sha256 : undefined
        })
      }

      if (!updateAvailable || input.version !== manifest.version || input.sha256 !== manifest.sha256)
        return json({ error: 'No matching update is available' }, 409)

      const updateFile = await env.GGE_UPDATES.get(manifest.fileKey)
      if (!updateFile) return json({ error: 'Update package is unavailable' }, 404)
      return new Response(updateFile.body, {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/vnd.microsoft.portable-executable',
          'Content-Disposition': `attachment; filename="${manifest.fileKey.split('/').pop()}"`,
          'Content-Length': String(updateFile.size),
          'X-GGE-Version': manifest.version,
          'X-GGE-SHA256': manifest.sha256,
          'Cache-Control': 'private, no-store'
        }
      })
    } catch (error) {
      console.error('Update service error:', error.message)
      return json({ error: 'Update service temporarily unavailable' }, 503)
    }
  }
}
