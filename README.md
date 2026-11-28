# Kiro and the Dark Portal

Code for the [Kiro and the Dark Portal workshop](https://michalkrzyzanowski.com/workshops/kiro/).

## Choose your starting point

| Exercise | Start here |
| --- | --- |
| First drive and writing a feature spec | Open the root [index.html](index.html) in a desktop browser. Read [GAME-BRIEF.md](GAME-BRIEF.md) for the first-drive and passenger rules. The existing [Last Fare draft](.kiro/specs/last-fare/requirements.md) is available for comparison. |
| 75-minute workshop and Night Shift | Open [last-fare/index.html](last-fare/index.html). This completed Last Fare build includes the pickup, delivery, and on-screen fare receipt. Its [playtest route](last-fare/README.md#route-for-a-review-playtest) and [example implementation spec](last-fare/.kiro/specs/dark-portal/requirements.md) are included. |

Both games run directly from disk. From the repository root, run the Last Fare rule tests with Node.js LTS.

```sh
node --test last-fare/mission.test.cjs
```

## Night Shift handoff

1. Fork or copy this repository to a GitHub repository your team can write to. Open its root in Kiro IDE and verify the Last Fare tests pass.
2. Follow the [Night Shift lesson](https://michalkrzyzanowski.com/workshops/kiro/dark-portal-night-shift). Write the requirements, design, and tasks in `.kiro/specs/night-shift/`. Decide when a fare counts, how it is stored, and what players see when storage fails.
3. Commit and push the approved spec. Connect Kiro Web to your workshop copy and turn on Autonomous. In the lesson's assignment, tell Kiro to implement Night Shift in `last-fare/` and verify it with `node --test last-fare/mission.test.cjs` from the repository root.
4. Review the PR against your own acceptance criteria. An empty visit to the powered portal should create no entry. Complete two fares with a restart between them, reload, and check that each fare appears exactly once.
