# Life Skills Adventure classroom setup

Pip guides children through grocery shopping, serving a customer, household routines, and a bus journey. The game runs in a desktop browser using HTML5, embedded CSS, JavaScript, and a local copy of Phaser 4.2.1. TypeScript is the editable source.

## Play on the classroom PC

Start Apache in the XAMPP Control Panel and open [Life Skills Adventure](http://localhost/LifeSkillsAdventure/). The verified installation uses port 80 and serves the game from `C:\xampp\htdocs\LifeSkillsAdventure`. Start the XAMPP database module as well for saved profiles. The installed server is MariaDB 10.11.19 on port 3306. Apache alone supports Guest play. The game and backend operate without internet access.

## Build and preview

Use PowerShell in the repository root. Development was verified with Node.js 26.15.0 and npm 11.21.3. The first install needs access to the npm registry or a populated npm cache.

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run typecheck
npm.cmd run build
```

The lockfile pins the install. esbuild 0.25.12 bundles `src/main.ts` into `dist/bundle.js`. TypeScript 5.9.3 checks the application in strict mode using Phaser's own declarations. The tiny CommonJS shim maps source imports to the global engine loaded by the HTML. Load the vendor script first.

For a Guest-only development preview, run the following command and visit [the preview](http://127.0.0.1:8010/). Use the Apache deployment for normal play. Stop the preview with Ctrl+C.

```powershell
& C:\xampp\php\php.exe -S 127.0.0.1:8010 -t .
```

## Deploy a build

```powershell
.\scripts\deploy.ps1 -DocumentRoot C:\xampp\htdocs
```

Run the deploy script after a successful build, then reload the Apache URL. It copies the runtime, referenced media, and license notices into the application subdirectory. A build alone updates only the development copy. If the destination already contains a different application, the script stops.

## Directory guide

| Path | Contents |
|---|---|
| `index.html` | Browser entry, CSS, local font and script references |
| `src/scenes`, `src/data`, `src/ui` | Screens, educational content, characters, and controls |
| `src/platform.ts`, `src/audio.ts` | Browser persistence and audio settings |
| `assets/` | Original character, environment, item, audio, and font files |
| `vendor/phaser/` | Pinned browser engine and dependency notices |
| `scripts/`, `dist/` | Build and deployment tools, and compiled JavaScript |

The original Pillowfort export, QA logs and classroom records are kept separately.

## Profiles, adventures and storage

Click **Play** on the original menu. Enter a fictional nickname and choose **Create Profile**, or select an existing explorer and choose **Continue Adventure**. Anyone on this classroom computer can select a local profile. Nicknames use 2–24 Unicode letters or numbers, spaces, underscores, or hyphens. Spaces at the ends are trimmed. The database's Unicode collation treats case and accent equivalents as duplicates.

The map shows the explorer, the number of distinct buildings completed, and the best stars on each completed building. **Switch Player** changes explorer. **Adventure History** shows the latest 20 attempts with counts, mistakes, and local display times. Complete each building once, in any order, to earn **Life Skills Champion**. A repeat visit retains the badge. Scoring is unchanged: up to one mistake earns three stars, two to four earns two, and five or more earns one. The Bus Station always awards three stars for completion.

**Play as Guest** works if the database or API is unavailable. Guest progress and the achievement last in this open game page, including returns to the map. A page reload starts a fresh Guest adventure. Guest results never enter a profile. For a classroom demonstration, create an explorer, complete Grocery, close the browser, then reselect the same explorer and open History.

## How a result is saved

Phaser manages scenes, input, learning cards and animations. Each building starts a new UUID on entry, restart or Replay. The shared victory scene passes its actual completion data to `src/services/PlayerService.ts`. It maps Grocery to 13 items, Restaurant to 8 food items, Family House to **4 tasks** using the task count, and Bus Station to 10 activities. The frontend and PHP share the definitions in `backend/buildings.json`.

`src/services/ApiService.ts` sends same-origin JSON using Fetch with a four-second timeout. PHP reads the selected explorer from its session, checks the CSRF token and expected explorer, validates the counts and scoring, then inserts a completed attempt through PDO. The database supplies the timestamp. A unique run ID prevents duplicate records even if two matching requests arrive together. A conflicting payload or owner receives HTTP 409.

One row in **players** can have many rows in **mission_results**, linked by a foreign key. Each attempt has its own stars, mistakes, units and completion time. A query groups attempts by building and calculates maximum stars, attempt count and latest completion. Four distinct completed buildings imply Champion. PHP reads those rows each time an explorer opens the map, including in a fresh browser session on this computer.

On a failed save, use **Try Again** on the victory screen or **Retry Save** on the Town Map after MariaDB returns. Before contacting PHP, the game writes one localStorage entry per completed profile run. It contains the explorer ID, run UUID, building, score and counts. Reopen the same browser profile at the same game URL, choose the original explorer, and click **Retry Save**. A successful server response clears that run. If MariaDB already recorded it before a response was lost, a retry acknowledges the same record. Other explorers cannot submit it. Guest never enters this queue. Clearing site data removes local pending results. When browser storage is blocked or full, keep the page open until the save succeeds. An accepted MariaDB record survives clearing browser storage. Previously confirmed map data stays visible during a temporary refresh failure.

## Set up MariaDB on another classroom installation

1. Start Apache and the XAMPP database module. Verify the database is MariaDB and PHP has `pdo_mysql`. In this installation they are PHP 8.4.28 and MariaDB 10.11.19.
2. As the database administrator, import [database/schema.sql](../database/schema.sql), for example using the **Import** tab of local phpMyAdmin. Inspect any pre-existing database with the same name first. The schema creates InnoDB tables and indexes and contains no data resets.
3. On a fresh installation, create the local application account in an administrative SQL session. Replace the password placeholder with a new private password.

```sql
CREATE USER 'lsa_game'@'127.0.0.1' IDENTIFIED BY 'REPLACE_WITH_A_NEW_PRIVATE_PASSWORD';
GRANT SELECT, INSERT ON life_skills_adventure.* TO 'lsa_game'@'127.0.0.1';
```

4. Copy [backend/database.example.json](../backend/database.example.json) to `C:\xampp\lsa-private\database.json`, outside `htdocs`. Enter the corresponding private password and port. Limit file access to the local administrator and account running Apache. An alternative private location can be supplied via the process environment variable `LSA_DB_CONFIG`.
5. Build and deploy using the commands above. Open [the health endpoint](http://localhost/LifeSkillsAdventure/api/health.php) and check for `"database":"available"`. A normal deployment copies only an explicit list of runtime files and never applies SQL or changes records.

## API and classroom privacy

All routes live under `api/` relative to the game. Success responses contain `success` and `data`. Errors contain `success:false` and an error code and message. Read the session first to obtain a CSRF token. Include `X-CSRF-Token` on JSON POSTs. Send the active ID in `X-Explorer` for progress, history and saves as a check against stale tabs. PHP always takes the actual owner from the session. Selecting a profile rotates the cookie and token.

| Route | Input | Output |
|---|---|---|
| GET health.php | None | Database availability |
| GET / POST players.php | None / nickname | Profile list / new ID and nickname |
| GET / POST session.php | None / player_id (null for Guest) | Selected ID and CSRF token |
| GET progress.php | Active session | Per-building best, attempts and latest time |
| POST results.php | run_id, building_id, stars, mistakes, completed_units, total_units, unit_type | New or matching result ID |
| GET history.php | Active session | Latest 20 completions in descending order |

Apache restricts the application to local requests; the API also checks for loopback. The account connects over loopback and has SELECT and INSERT privileges only. The PHP session cookie is HttpOnly and SameSite Strict, and gains Secure over HTTPS. The game accepts only JSON objects of at most 4 KiB for writes, uses prepared statements, and renders nicknames as text. No real names, contact details, passwords or analytics are needed. Gameplay runs in the browser. PHP validates a result's structure and consistency but cannot verify every player action or real-world skill. Public deployment would require authentication, access controls, privacy review and deployment hardening.

## Original media and browser preferences

Music and sound-effect preferences use `lsa_settings`. The best star result across missions uses `lsa_bestStars`. These keys belong to the browser origin. Use the same browser profile and Apache URL for a demonstration across reloads. When storage is unavailable, saves last for the current page session. This legacy best belongs to the browser and is separate from a player's MariaDB progress.

The vendor engine came from `phaser@4.2.1/dist/phaser.min.js` in the official npm package. Its SHA-256 is `66348B1B5141E49B7D5EBBE688CDDCB502EAB1CB00F21C538686A5B2C5ABE4DE`, matching the [original CDN artifact](https://cdn.jsdelivr.net/npm/phaser@4.2.1/dist/phaser.min.js). Phaser and eventemitter3 notices are in `vendor/phaser/`. The font license is in `assets/fonts/OFL.txt`. Retain the original `LICENSES.txt`. The artwork and audio are included for this game.

## Classroom demonstration

1. Start **Apache** and **MySQL** in XAMPP and open the game URL above. The MySQL-labelled module runs MariaDB.
2. Click **Play**, enter a fictional nickname and choose **Create Profile**. The Town Map begins at 0 / 4.
3. Complete Grocery Store with one milk, one bread, three apples, six eggs, one orange juice and one cheese. Wait for **Progress saved!**, then choose **Continue**.
4. Show the Grocery stars and **1 / 4 Buildings Completed**. Open **Adventure History**. Reload, choose the same nickname, and show the saved entry.
5. Open [local phpMyAdmin](http://localhost/phpmyadmin/). In the **life_skills_adventure** database, show the explorer in **players** and the matching 13-item row in **mission_results**.
6. Complete the other three missions and show the Champion badge. Use **Switch Player** to verify another explorer has a separate history.
7. Choose **Play as Guest**. Guest starts with its own session progress and can play while MariaDB is unavailable.

Use 1280 × 720 or larger for the presentation. At 762 × 484 the map controls wrap to leave the Bus Station name visible. Chrome and Edge both support the desktop demonstration.

Keep the classroom application local. Bind MariaDB to loopback on a dedicated installation and keep the API under Apache’s local access rules. Do not expose the classroom database or PHP endpoints to the internet.
