# GUESS WHO? — Celebrity Showdown

A mobile-first, portrait-enabled, real-time celebrity guessing tournament for 2–16 friends. Vanilla HTML/CSS/JavaScript, host-authoritative game state, PeerJS 1.5.5 and WebRTC. There is no paid database, mandatory registration or build step. Use a separate WhatsApp group call for discussion.

## Deploy to GitHub Pages

1. Create a public repository named `guess-who` at https://github.com/new. If using ChatGPT's GitHub connector, grant it access to this new repository.
2. Upload the extracted ZIP contents to the repository root: `index.html`, `style.css`, `data.js`, `engine.js`, `app.js`, `.nojekyll` and optionally the README and tests. Do not upload just the ZIP or nest the files in another directory.
3. Under **Settings → Pages**, select **Deploy from a branch**, branch `main`, directory `/ (root)`, then **Save**.
4. After a successful Pages deployment, open `https://YOUR-USERNAME.github.io/guess-who/`.
5. One player creates a tournament and shares the six-digit code/link. Others join and enter unique names. The host reveals the bracket after everybody connects. Every included player must confirm Ready before the first match starts.

No additional hosting charge is required for a small public GitHub Pages project within GitHub's free limits. PeerJS Cloud is a third-party signaling service, not a guaranteed unlimited service. The pinned PeerJS browser library is fetched from jsDelivr; no credentials or secret API keys are needed. This build uses public STUN endpoints and no TURN relay.

## Rules

- The host takes part as a normal player. 2–16 connected players may start. Pairings are shuffled with Web Crypto; random byes fill a power-of-two knockout bracket. Each tournament needs exactly N−1 decisive matches, not counting rematches. Matches run sequentially; spectators see both answers and must not tell the active players.
- Every active player sees their own assigned celebrity, not the opponent's secret. Opponent guesses and search history are not publicly shared. The host necessarily holds the complete state; this is a trusted-friends game, not a cheat-proof competitive service.
- The host reveals a locked visual bracket. All participants, including those with byes, confirm Ready; the first match then starts automatically. For subsequent matches, both competitors mark Ready. The first turn is random. A player answers the previous verbal question, asks their own and presses **Pass turn +5s**. The clock pauses and grants precisely 5 seconds to the passing player; the opponent's clock starts. A duplicate pass for the same turn is rejected. The game does not record or validate verbal conversation.
- Players search by name, partial spelling, alias or nickname and submit their selected celebrity during their own turn. Three wrong regular guesses are allowed, after which regular guesses are locked; the other player can still win. When both exhaust their attempts, a new celebrity pair is assigned and the match restarts. The first valid correct submission accepted by the host wins. A timeout grants the expired player one additional 10-second final attempt; failure awards the match to the opponent.
- The host has an optional absolute wall-clock cap (off by default): combined base time + 2 minutes. When enabled, both players get a 10-second final-guess window if the cap is reached before a personal timeout. If neither gets it right, a fresh rematch starts. Increments mean there is no fixed overall match duration when this is off; even with the cap, rematches and disconnects can extend the tournament.
- Each decisive match advances the winner automatically after a 5-second result screen. The host may advance immediately or end the tournament. The champion and final win/loss records are shown.

### Progressive clocks and difficulty

Clock values are **per player**, not per match. Final is always 5 minutes; for a single-stage (two-player) tournament, that match is the final.

| Stages | Clock progression |
|---|---|
| 1 | 5:00 |
| 2 | 2:00 → 5:00 |
| 3 | 2:00 → 3:30 → 5:00 |
| 4 | 2:00 → 3:00 → 4:00 → 5:00 |

The first non-final stage has 10 options, an additional intermediate stage 15, and the semifinals 20 if not the first stage. The final allows search across the full 220-name curated catalogue. Both target names come from the same stage difficulty tier. Difficulty is curated by approximate name recognition (subjective, not based on a measured ranking); celebrities are not repeated as assigned secrets in a tournament unless the available tier is exhausted. Each player sees the same candidate pool in early rounds. Celebrity portraits appear on own identity cards, search results, spectator and result cards when a licensed asset is available; initials are shown otherwise.

## Connectivity and recovery

- Host's browser holds the tournament state. Keep it open and awake. Refreshing/closing the host ends the active tournament. There is no persistent server-side save or host migration.
- A guest may reconnect with their same room code and tab/session token. A reconnect restores the original participant while the host remains online. If an active guest disconnects, their match pauses. Host can explicitly forfeit a disconnected player if they cannot return.
- Connection establishment allows 45 seconds per attempt and two automatic retries; error messages remain visible. Direct WebRTC may fail on particular mobile networks, browsers, NATs or firewalls without TURN relay. Additional STUN servers do not guarantee connectivity. On a failed connection, try the same network, Chrome, or another device. No claim is made that every network will work.
- The game assumes cooperative friends: spectators and the host can see answers. Players may not inspect game internals or share answers over WhatsApp.

## Source files

- `index.html`: application shell and pinned PeerJS CDN script.
- `style.css`: responsive dark game UI.
- `data.js`: 220-name curated catalogue, categories, difficulty tiers, aliases and fuzzy search.
- `engine.js`: tournament brackets, clocks, guesses, privacy-filtered state, scoring and advancement.
- `app.js`: rendering, host/guest networking, lobby, controls, reconnection and state sync.
- `test-engine.cjs`: engine tests using Node.js built-in test runner.
- `tests/`: optional browser integration test harness. Its mock transport is **test-only** and never loaded by the actual website.

## Tests

`node --test test-engine.cjs` (Node 20+ with Web Crypto; verified on Node 22).

Optional: `pip install playwright`, install Chromium via `playwright install chromium`, then `python tests/browser-integration.py` (or set CHROMIUM_PATH to a Chromium executable). This test injects the production application into five same-page frames with a test-only in-memory network adapter. It verifies the real UI and host message handling, not PeerJS/WebRTC transport. Actual cloud signaling and cross-network mobile connections still require a live device test. See `TEST_REPORT.md`.

## V2 portraits and unanimous tournament confirmation

- The full catalogue contains 700 names, including 120 football players. All original IDs and difficulty tiers are retained.
- The host reveals the knockout diagram in a locked preview. A disconnected participant must reconnect and reconfirm; the host may cancel the draw to return to the lobby. No identities or match clocks are sent during the preview.
- The importer in `scripts/import-portraits.py` resolves English Wikipedia identities to Wikidata human entities and Wikimedia Commons image claims, checks category and licenses, downloads small thumbnails, and records creator, source, license and changes in `photos/CREDITS.md`. Missing or uncertain records show initials, not invented photos. Historical portraits may be artwork. Automatic identity checks are not a substitute for human review.
- `.github/workflows/celebrity-photos.yml` is a repository-side job which imports and commits eligible image files to `main`; actual coverage depends on Wikimedia availability and licensing. It can be manually rerun from Actions if needed. The UI prefers the GitHub Pages assets and can also read the committed assets from this repository's raw GitHub URLs so bot commits can become visible even when branch-based Pages does not rebuild automatically.
- Refresh the game in every player's browser for V2. Its PeerJS room namespace is versioned to avoid mixing old and new clients.

## V2.1 recognition and portrait fallback

- First non-final stage uses 93 explicitly curated very familiar personalities, intermediate stages 117 familiar personalities, and the final 181 moderately challenging, recognizable personalities. The remaining 309 are catalogue-only, never assigned as secret identities. All 700 names remain searchable in the final. Round clocks and readiness are unchanged.
- When the local photo manifest does not contain a usable portrait, the browser requests a free page image for an exact Wikipedia identity, checks category and disambiguation, and validates the source and license against Wikimedia Commons. It displays the attributed Commons thumbnail directly and caches the metadata for the browser session. Local images take precedence. Missing/blocked photos retain initials. Runtime credit links appear below the game. This fallback depends on internet access and Wikimedia availability; it is not a verified 700-photo local collection.
- The importer now rebases its photo-only commit before pushing, to avoid a gameplay update racing the image import. Version 2.1 rooms are isolated from earlier clients; refresh all devices.

## V2.2: familiar personalities only

The active catalogue now contains 220 names: 68 Kollywood actors, 68 familiar Hollywood/Marvel actors, 63 cricket stars and 21 major business figures. The three recognition tiers contain 67, 76 and 77 names respectively. Other categories are excluded from selection and search. Existing IDs and portrait files are retained where applicable. All 220 names are searchable in the final; clocks, readiness and tournament rules are unchanged. Refresh all browsers before starting a V2.2 room.
