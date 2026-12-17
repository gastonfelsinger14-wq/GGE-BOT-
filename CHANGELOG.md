# Changelog · Registro de cambios

## GGE BOT PORTABLE 0.5.1

- Move the plugin panel around the map, select a language and switch plugins on or off in the same Brave session.
- Activate with your Payhip license. Current plugins download at launch.
- Mové el panel sobre el mapa, elegí el idioma y activá o desactivá plugins en la misma sesión de Brave.
- Activá el programa con tu licencia de Payhip. Los plugins vigentes se descargan al iniciar.

[▶ Demo](https://raw.githubusercontent.com/gastonfelsinger14-wq/GGE-BOT-/main/media/gge-portable-demo.mp4)

# GGE Bot Desktop

## Version 1.3.4

- Foreign Lords and Bloodcrows use siege tools in wave one and optional glory flags from wave two. Each sector prioritizes the wall and either the moat or shields based on the spy report.
- When melee defenders outnumber ranged defenders by at least two to one, the bot prioritizes the moat. Otherwise it prioritizes shields. The log shows the choice and remaining defenses.
- Optional +3 war wagon requires a level 4 workshop, available stock and enough troops. Other Sceat tools and grappling hooks stay excluded.
- The three extra waves can carry glory flags if enabled and in stock. The total depends on tool capacity.

## Versión 1.3.4

- Extranjeros y Cuervos usan asedio en la primera oleada y banderas opcionales desde la segunda. Cada sector prioriza el muro y elige foso o escudos según el informe.
- Si hay al menos dos defensores cuerpo a cuerpo por cada defensor a distancia, el bot prioriza el foso. En los demás casos prioriza los escudos. El registro indica la decisión y las defensas pendientes.
- El carro opcional de +3 oleadas requiere taller de nivel 4, existencias y tropas suficientes. Los ganchos y las demás herramientas Sceat quedan excluidos.
- Las tres oleadas adicionales pueden llevar banderas si están activadas y hay existencias. La cantidad depende de la capacidad de herramientas.

## Version 1.3.3

- Corrected Berimond Invasion troop counts in the activity log; the count now comes from the submitted formation.
- Shortened Berimond Invasion logs by removing serialized server payloads and construction IDs.
- Aligned classic Nomad and Samurai camp levels, and Khan camp lookups, with current client and item data.
- Applied combat-specific PvE/PvP bonus filtering and improved reinforcement-slot allocation in the affected attack plugins.

## Versión 1.3.3

- Corregí el conteo de tropas de Berimond Invasion en el registro; ahora se calcula desde la formación enviada.
- Simplifiqué los registros de Berimond Invasion y quité los datos serializados del servidor y los IDs de construcciones.
- Alineé los niveles de campamentos clásicos de nómadas y samuráis, y la búsqueda de campamentos Khan, con los datos actuales del cliente y los items.
- Ajusté el filtrado de bonus PvE/PvP y el reparto de refuerzos en los plugins de ataque modificados.
## Version 1.3.2

- Berimond Invasion now checks the fresh server target data before sending an attack and rejects targets outside the selected faction.

## Versión 1.3.2

- Berimond Invasion ahora comprueba los datos frescos del objetivo antes de enviar el ataque y descarta campamentos que no sean del bando elegido.

## Version 1.3.1

- Enforced the selected Bear/Lion faction again immediately before sending each attack.
- Logs now show the camp counts by faction and identify the chosen side on each attack.

## Versión 1.3.1

- Se volvió a verificar el bando elegido justo antes de enviar cada ataque.
- Los registros muestran cuántos campamentos hay de cada bando e identifican el objetivo de cada ataque.

## Version 1.3.0

- Added Bear/Lion camp selection and faster respawn scans to Berimond Invasion.
- Reused the pending player profile lookup to prevent duplicate gpi listeners.
- Added event and target scan status to Berimond logs.

## Versión 1.3.0

- Se agregó la selección entre campamentos de osos y leones y la detección más rápida de reapariciones.
- Se comparte la consulta del perfil del jugador para evitar listeners gpi duplicados.
- Se agregó información del evento y del mapa a los registros del plugin.

## Version 1.2.9

- Fixed the update helper when the desktop process has already exited before the installer starts.

## Version 1.2.8

- Selecting event settings scrolls the configuration panel to its heading and brings it into view when needed.

## Version 1.2.7

- Kept event selection and event-specific settings together in the desktop workspace, with a clearer responsive list and configuration panel.
- Protected first-party JavaScript inside the desktop package with conservative obfuscation; the original source remains separate.
- Refreshes the official server list at startup and falls back to the cached list when the service is unavailable.
- Shows a clear hint when the selected server cannot find the player name.
- Includes the latest local diagnostics, activity and plugin fixes in the release build.

## Versión 1.2.9

- Corregida la instalación de actualizaciones cuando la aplicación ya se cerró antes de que arranque el instalador auxiliar.

## Versión 1.2.8

- Al elegir la configuración de un evento, el panel vuelve al encabezado y se desplaza a la vista si hace falta.

## Versión 1.2.7

- Se mantuvieron la selección del evento y sus ajustes en el mismo espacio, con una lista y un panel de configuración más claros y adaptables.
- Se ofuscó de forma conservadora el JavaScript propio dentro del paquete de escritorio; el código fuente original permanece separado.
- Actualiza la lista oficial de servidores al iniciar y usa la copia local si el servicio no está disponible.
- Muestra una indicación clara cuando el servidor elegido no encuentra el nombre del jugador.
- La compilación incluye los arreglos locales recientes de diagnóstico, actividad y plugins.

## Unreleased · Próxima versión

- Added an opt-in diagnostic report that copies limited app/device details to the clipboard. It does not include logs or credentials and is not sent automatically.
- Added public feature-status documentation and clarified that the Rift planner is manual and still in development.
- Se agregó un informe de diagnóstico opcional que copia datos técnicos limitados al portapapeles. No incluye registros ni credenciales y no se envía automáticamente.
- Se agregó el estado público de las funciones y se aclaró que el planificador de la Fisura es manual y sigue en desarrollo.

## Version 1.2.6

- Unified the desktop interface and improved plugin configuration.
- Added in-app update checks with Payhip license validation.
- Update packages are verified with SHA-256 before installation; restart and install requires user confirmation.
- Clarified that the Rift planner is still in development.

## Versión 1.2.6

- Se unificó la interfaz de escritorio y se mejoró la configuración de plugins.
- Se agregaron actualizaciones dentro de la app con validación de licencia Payhip.
- Los paquetes se verifican con SHA-256 antes de instalar; el usuario confirma el reinicio y la instalación.
- Se aclaró que el planificador de la Fisura sigue en desarrollo.
