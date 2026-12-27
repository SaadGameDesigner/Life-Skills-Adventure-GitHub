# Life Skills Adventure · Little Town Learning

A desktop browser game for children aged 6–10. Pip the red panda invites players to explore four places in Little Town. Players count groceries, serve a customer, choose tools for household routines and decide how to help fellow passengers on a bus.

![Pip welcomes players to Life Skills Adventure](docs/images/menu.png)

## Explore Little Town

Choose any building on the map. Drag objects with the mouse or click a response to a story prompt. Learning cards explain new items, and a wrong answer gives the player another chance.

| Mission | What the player does | Goal |
| --- | --- | --- |
| Grocery Store | Help Clover fill a shopping basket from a list. | 13 items across 6 product types |
| Restaurant | Match Chef Bruno’s tray to a customer’s order. | 8 items across 6 foods and drinks |
| Family House | Pick the right tools for brushing teeth, cleaning, washing hands and sorting clothes. | 7 objects across 4 tasks |
| Bus Station | Travel with Ellie, return a lost toy, offer a seat and find the Town Park stop. | 10 decisions |

| Little Town Map | Grocery Store |
| --- | --- |
| ![The four buildings on the map](docs/images/map.png) | ![Shopping list and shelves with the basket at the bottom right](docs/images/grocery.png) |

Complete each building to earn **Life Skills Champion**. Replay a mission to improve its score. The first three missions award three stars for up to one mistake, two for two to four mistakes and one for five or more. The bus journey awards three stars on completion, including after retries.

## Choose a version

| | Browser demo | Classroom edition |
| --- | --- | --- |
| Hosting | Static HTML5 ZIP for itch.io | Local Apache, PHP and MariaDB |
| Player | Play immediately as Guest | Choose a nickname or play as Guest |
| Progress | Stays in the open page | Profiles keep history and best stars across visits |
| Network | No PHP or database calls | Local API only, no external services during play |

Use a desktop browser with a mouse. A landscape viewport of **1280 × 720** or larger works best. Press Play to enable audio, then adjust music and effects in Settings.

## Quick start

### Try the game locally

The repository includes the compiled classroom bundle, local Phaser engine and media. With PHP installed, run this command from the repository root and open [the local preview](http://127.0.0.1:8010/).

```sh
php -S 127.0.0.1:8010 -t .
```

Select **Play → Play as Guest**. The preview does not need MariaDB. Keep the development server bound to loopback and stop it with Ctrl+C.

### Build the browser demo

Use Node.js and npm. The ZIP command uses the built-in Windows tar utility or `bsdtar` on other systems.

```sh
npm ci --ignore-scripts
npm run typecheck
npm run build:itch
```

Upload `dist/guest/Life-Skills-Adventure-itch.zip` as an HTML game. This archive contains a root-level `index.html`, browser scripts, styling, game assets and license notices. The build skips profile selection and excludes server files. Reloading the demo starts a new Guest adventure.

### Run the classroom edition

1. Start Apache and MariaDB in XAMPP. Enable PHP’s `pdo_mysql` extension.
2. Follow the [database setup](docs/classroom.md#set-up-mariadb-on-another-classroom-installation) to import [the schema](database/schema.sql), create a restricted local account and store credentials outside the web root.
3. From the project root, run the following in PowerShell after installing the development dependencies above.

```powershell
npm.cmd run build
.\scripts\deploy.ps1 -DocumentRoot C:\xampp\htdocs
```

4. Check [database availability](http://localhost/LifeSkillsAdventure/api/health.php), then open [Life Skills Adventure](http://localhost/LifeSkillsAdventure/). Create a fictional nickname, finish a mission, reload and select the same explorer to verify progress.

For a failed save, select the original explorer in the same browser profile and use **Retry Save**. A unique run ID prevents duplicate records. Clearing browser storage before confirmation can erase a pending result. Anyone on the classroom PC can select a local nickname. Keep the profile API and database private.

## How the code fits together

The game uses TypeScript, Phaser 4.2.1, HTML and CSS. esbuild bundles the browser code. PHP accesses MariaDB through PDO. Node.js is only needed for development.

| Path | Responsibility |
| --- | --- |
| [src/main.ts](src/main.ts) | Registers eight scenes and configures the Phaser canvas. |
| [src/scenes](src/scenes) and [src/data](src/data) | Implement the missions and define the educational content. |
| [src/ui](src/ui) and [assets](assets) | Render characters, dialogue and controls with local artwork, fonts and sound. |
| [src/services](src/services) | Manage Guest progress, player selection, API calls and pending saves. |
| [api](api) and [backend/buildings.json](backend/buildings.json) | Validate sessions, mission totals, scores and ownership. |
| [database/schema.sql](database/schema.sql) | Links each explorer to completed attempts in two tables. |

See the [classroom guide](docs/classroom.md) for API routes, storage, setup and a demonstration walkthrough.

## Verification

The classroom release passed 101 of 103 planned checks with no failures. Chrome and Edge completed all four missions. Physical speaker output and independent access from a second network device remained unverified. The release checks measured software behaviour, not learning outcomes.

## Credits and usage

A Web Development & Design university project by **Saad Ahmed** and **Waleed Zaman**, adapted from a Google Pillowfort prototype. The standalone edition preserves the original missions, characters and audio.

See [third-party notices](LICENSES.txt), [Phaser](vendor/phaser/LICENSE.md), [eventemitter3](vendor/phaser/eventemitter3-LICENSE.txt) and the [font license](assets/fonts/OFL.txt). Publication of the game does not grant a separate license to reuse the illustrations or audio.
