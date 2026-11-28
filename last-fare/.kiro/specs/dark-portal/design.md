# Kiro and the Dark Portal — design

## Files

| File | Responsibility |
| --- | --- |
| `index.html` | Static page, visible controls and objective, Canvas, original artwork, map, input, collision and rendering. Load `mission.js` with a classic relative script so the game opens via `file://`. |
| `mission.js` | Pure mission transitions shared by the browser and Node. Expose the same functions to both runtimes. |
| `mission.test.cjs` | Exercise the production mission rules with `node:test` and `node:assert/strict`. |
| `README.md` | Local launch and test commands, controls and a route for the review playtest. |

## Game state and inputs

- Use a fixed logical Canvas size. Define an explicit spawn, road layout, obstacles, three unique battery pickups, a pickup zone and a portal zone. Leave enough clearance for the cab to negotiate corners. Normalize diagonal input and prevent the cab from leaving the map or crossing obstacles.
- Keep position and keyboard state in the browser. The player counts as stopped when all arrow keys are released and the cab has zero movement. Attempting to drive into a wall counts as driving for pickup purposes. Clear held keys when the window loses focus. Handle E and R on a fresh key press.
- Mission state tracks collected battery IDs, passenger state (`hidden`, `waiting`, `aboard`, `delivered`) and the current portal hint. Pass explicit events from the browser for battery contact, a pickup attempt and portal contact. Derive lamp count and power from collected IDs. Derive the win screen and receipt from `delivered`.
- A third unique pickup moves the passenger from `hidden` to `waiting`. An eligible E press moves the passenger from `waiting` to `aboard`. Entering the powered portal empty sets the hint. Leaving the portal clears it. Entering aboard moves the passenger to `delivered`. Freeze driving after delivery. R resets mission and driving state from every phase.

## Verification

Run `node --test mission.test.cjs`. Then open the game from disk in a desktop browser. Check the dark portal visit, battery routes, moving and stationary pickup attempts, powered portal visit with an empty cab, successful delivery and restart. The PR should identify the browser checks actually run and report any checks the environment prevented.
