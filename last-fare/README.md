# Kiro and the Dark Portal: The Last Fare

A short single-player browser game. A little ghost drives a purple cab through a neon town, powers a dark portal with three batteries and delivers one final passenger through it.

## Play locally

No build, server or network is needed. Open `index.html` directly in a desktop browser (double-click it, or open `file:///<path>/index.html`).

| Key | Action |
| --- | --- |
| Arrow keys | Drive (hold to move, release to stop) |
| E | Pick up the passenger (cab stopped inside the CAB STOP box; fresh press required) |
| R | Restart the run at any time |

### Route for a review playtest

The cab starts at the bottom centre. Positions below are on the 800x500 canvas.

1. Hold Left along the bottom street to the far left, then Up to the battery at the left edge (1 lamp).
2. Go down to the middle street, Right to the far right edge, then Up to the battery (2 lamps).
3. Go back to the middle street, Left to the middle, then Up into the plaza and portal. With two batteries the portal stays dark and nothing happens.
4. Go back down to the middle street (y=230), then Right to the gap between the two lower buildings (x=530). Go Down to the bottom street and Right to the battery at the bottom right (3 lamps). The portal pulses and a ghost passenger appears in the CAB STOP box on the left of the middle street.
5. Drive into the portal empty: the hint "Pick up your passenger" appears. Drive away and the hint clears.
6. Go to the CAB STOP box. Pressing E outside it, or while an arrow key is held, does nothing. Stop, release arrows, and press E once to board.
7. Drive into the portal. The win screen shows one receipt, "1 passenger delivered". Press R to start again.

## Tests

```
node --test mission.test.cjs
```

The tests cover the pure mission rules in `mission.js` (no browser needed). Collision, input and rendering live in `index.html` and are checked by playing the game.

## Files

- `index.html`: page, Canvas drawing, map, input and collision.
- `mission.js`: mission rules shared by the browser and Node.
- `mission.test.cjs`: rule tests using `node:test`.
- `.kiro/specs/dark-portal/`: requirements, design and tasks.
