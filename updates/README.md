# Private automatic updates

This service keeps the update EXE in a private Cloudflare R2 bucket and checks each buyer's Payhip license before returning update data or the installer. Do not put the Payhip product secret in the desktop app or a public GitHub file.

## Payhip setup

1. In the product's Advanced Options, enable **Generate unique license keys for each sale**.
2. Copy the product secret key from that product's license-key settings. Keep it private; use it only as a Cloudflare Worker secret.

## Cloudflare setup

1. Install Wrangler and authenticate it with your Cloudflare account.
2. Create an R2 bucket named `gge-bot-updates`.
3. From this folder, set the Payhip secret and deploy:

   ```powershell
   npx wrangler secret put PAYHIP_PRODUCT_SECRET
   npx wrangler deploy
   ```

4. Record the Worker URL. Configure it as the update endpoint in the desktop app before building a release.

## Publish a version

Build the new desktop EXE. Calculate its SHA-256 and create `stable.json`:

```json
{
  "version": "1.2.0",
  "changelog": ["Describe the changes shown to users."],
  "fileKey": "releases/GGE-Bot-Portable-Tutorial-v1-2.exe",
  "sha256": "64-character SHA-256 of the EXE"
}
```

Upload the EXE and manifest to the private R2 bucket:

```powershell
npx wrangler r2 object put gge-bot-updates/releases/GGE-Bot-Portable-Tutorial-v1-2.exe --file .\GGE-Bot-Portable-Tutorial-v1-2.exe
npx wrangler r2 object put gge-bot-updates/stable.json --file .\stable.json
```

When an installed app checks for updates, it displays the version and changelog. After the buyer confirms, it downloads the EXE through the Worker, verifies the SHA-256, replaces the running portable EXE, and restarts.

The Worker verifies licenses on both the check and download requests. Its Payhip secret remains in Cloudflare. The public GitHub repo should contain source code, screenshots, and the Payhip product link, never the paid EXE or the Payhip product secret.
