# Kiro and the Dark Portal — implementation tasks

- [x] 1. Build the Canvas town and driving loop (R1). Set up `index.html`, original graphics, a connected layout, keyboard movement, collision and the controls and objective display.
- [x] 2. Implement the mission core and rule tests (R2–R4). Use `mission.js` and test that duplicate battery IDs leave the count unchanged, the third pickup reveals the passenger, early portal visits leave the mission active, an empty powered visit shows the hint, invalid and repeated pickup attempts have no effect, delivery requires a passenger and restart restores the initial state from each mission phase.
- [x] 3. Wire the mission into the game (R1–R4). After tasks 1 and 2, connect collision and key events to the tested rules. Render batteries, lamps, portal, waiting and aboard passengers, objective and portal hint. Verify that a held E cannot trigger pickup after stopping.
- [x] 4. Add the fare receipt (R3–R4). After task 3, show “1 passenger delivered” on the win screen. Test the receipt on a powered empty-cab visit, successful delivery and immediately after restart.
- [x] 5. Verify and open a PR (R1–R4). After task 4, run `node --test mission.test.cjs`, follow the walkthrough in the browser if available and document the controls and a working route in `README.md`. Update checkboxes only for completed tasks. Open a PR against the selected base branch with the test command and result, requirement coverage, browser checks and any remaining gaps. Leave the PR open for review.

## Acceptance walkthrough

1. Open `index.html` from disk. Drive into the portal with two batteries. Confirm two lit lamps, a dark portal and an active mission.
2. Collect the third battery. Confirm all lamps are lit and the passenger appears. Visit the portal empty. Confirm the pickup hint and the ability to leave the square.
3. Press E outside the zone. Hold E while driving into the zone, then stop without releasing E. Confirm neither attempt boards the passenger. Release E and press it again at rest. Confirm exactly one passenger boards.
4. Enter the portal with the passenger. Confirm the win screen and exactly one receipt. Press R and verify the cab, batteries, lamps, passenger, objective and receipt reset. Repeat a run through pickup and verify R also works before delivery.
