[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/lih186452-droid/makefun-escape-room/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/lih186452-droid/makefun-escape-room/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

# The Clockmaker’s Last Hour

Three locks stand between you and dawn. Find the hour hidden in a mountain painting and follow the clockmaker’s celestial alphabet across a single workshop.

## Play

Double-click `game/index.html` to play offline. Local scripts, inline SVG and synthesized audio need no server. For the preview links below, run `node serve.ts` with Node 22.18+.

Inspect objects by clicking or tapping. Select an inventory item and then its target. Drag the dial or use the arrows and press Set for each number. Type keypad digits or tap the keys. Esc closes a panel and H gives progressively more specific hints. The journal records recent discoveries. After a minute without progress the game offers a nudge.

## Screenshot tour

| View | What to look for |
| --- | --- |
| [Cover](http://localhost:8080/?shot=cover) | Two open locks, four tools and the door reader |
| [Story](http://localhost:8080/?shot=story) | The clockmaker’s letter |
| [Safe](http://localhost:8080/?shot=safe) | The rotating dial and two journal clues |
| [Victory](http://localhost:8080/?shot=victory) | Rank, elapsed time and hints used |

## Puzzle chain · spoilers

1. Follow the soil on the rug to the plant. Take the key to the desk.
2. Collect the note and torch. Shine UV light on the mountain painting.
3. Set the grandfather clock to 8:35 and wind it. Keep the gear and moon digits 41.
4. Inspect the books. Match the clock slip’s sun, moon and star to 5, 7 and 2.
5. Fit the gear to the safe and set those three digits. Collect the card and sun digits 93.
6. Use the card on the door. Enter 9341 in the reader’s sun-before-moon order.

## Checks and packaging

Run `node test.mjs` for a simulated playthrough including incorrect answers. It tests the game handlers with a minimal document stub. Browser rendering requires separate inspection.

With Playwright and Chromium available, `node capture.cjs` saves the four real views listed in shots.json. Each JPEG must fit within 256 KiB. Run `MAKEFUN_OUTPUT_DIR=out node main.ts` after capture to copy the game and images and build the dossier. An empty screenshots directory causes the vendor library to reject the package.

MIT license.

Rank S requires zero hint requests and at most ten minutes. Rank A covers other runs with up to three requests. Four or more earn B. Reading the opening letter takes no game time.
