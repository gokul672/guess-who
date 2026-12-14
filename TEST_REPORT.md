# Verification report

- Node.js game-engine tests: 14/14 passed on the final engine, including odd/even brackets, difficulty progression, clock increments, privacy, correct/incorrect guesses, timeout, disconnect and forfeit.
- Browser integration: a five-player tournament completed four matches and produced a champion using five mobile-sized browser frames and a test-only in-memory network adapter. No JavaScript errors were reported in that successful run. The screenshots are from this test, not a live network session.
- A subsequent browser run that attempted to additionally exercise automatic timed advancement did not finish before the test execution timeout. Automatic advancement is implemented, but this end-to-end timer path has not been independently verified.
- Real PeerJS cloud signaling, WebRTC connections across different mobile networks and GitHub Pages deployment have not been tested in this environment. Test these on actual devices before relying on the game for a tournament.

## V2 verification

- The expanded data and engine were checked against the original catalogue: all 500 previous IDs, names and tiers retained; 700 unique IDs and names; 120 football players.
- All 18 existing and added engine test bodies passed in a JavaScript sandbox with deterministic Web Crypto and assertion shims. This verifies the engine logic, not an actual Node/browser/network run.
- Additional exhaustive bracket/readiness checks passed for all room sizes from 2 to 16, including an offline player blocking kickoff, reconnect and stale draw cancellation.
- App and portrait scripts parsed without JavaScript syntax errors. Browser integration harness updated for unanimous readiness; the revised browser harness and live multiplayer have not yet been executed here. Photo coverage depends on the separate repository import workflow and must be checked after its execution.

## V2.1 verification

- All 19 engine test bodies passed using the JavaScript sandbox's assertion and deterministic crypto shims, including every room size, curated recognition tiers and unchanged clocks. Verified 93 / 117 / 181 assigned-name pools and 700 total names.
- Portrait fallback and app JavaScript syntax checked. Online image requests and updated UI require real-browser verification; the local manifest was empty at the time the update was prepared.

## V2.2 verification

All 18 updated engine test bodies passed with deterministic crypto and assertion shims, including every room size from 2 to 16, category restrictions, tier assignments, aliases, final candidate count and existing tournament logic. Full browser multiplayer and portrait loading remain to be verified on devices.
