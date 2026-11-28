# Kiro and the Dark Portal — requirements

**The Last Fare** is a short single-player browser game. A little ghost drives a purple cab through a neon town, restores a dark portal and brings one final passenger through it.

## R1. Drive around town

1. When the player opens `index.html` directly, the game shall show a one-screen town, a cab at its starting position, three yellow batteries and a dark portal in the square.
2. While an arrow key is held, the cab shall move in the indicated direction where the street permits. When the movement keys are released, the cab shall stop. Buildings and map edges shall block movement.
3. From spawn, the cab shall be able to reach all three batteries, the cab stop and the portal using connected streets. The game shall display the arrow, E and R controls and the current objective.

## R2. Power the portal

1. When the cab touches an uncollected battery, the battery shall disappear and exactly one of the portal's three lamps shall light. Crossing the same spot again shall leave the count unchanged.
2. With zero, one or two batteries collected, entering the portal shall leave the mission active and the passenger shall remain absent.
3. When the third battery is collected, the portal shall pulse and one ghost passenger shall appear at the marked cab stop.

## R3. Pick up and deliver the passenger

1. When the player presses E while the cab is fully stopped inside the pickup zone and the passenger is waiting, the passenger shall board exactly once and become visible in the cab. E outside the zone, before the passenger appears, or while the cab is moving shall have no effect. A held E shall require a fresh press after stopping.
2. When the empty cab reaches the powered portal, the game shall show “Pick up your passenger” and allow the player to drive away.
3. When the cab enters the powered portal with the passenger aboard, the mission shall end successfully and the win screen shall show one receipt reading “1 passenger delivered”. The receipt shall appear only after a successful delivery.

## R4. Start a fresh run

When the player presses R in any mission state, the game shall immediately restore the spawn position, all three batteries, dark lamps, an empty cab and the initial objective. Any win screen, hint or receipt shall clear.

## Release scope

Use HTML Canvas, CSS and plain JavaScript with original drawn shapes. The game shall run offline when opened directly from disk in a desktop browser. Use Node's built-in test runner for mission rules. The deliverable is a reviewable GitHub pull request. Hosting, AWS resources, a backend, accounts, analytics and external game assets are outside this release.
