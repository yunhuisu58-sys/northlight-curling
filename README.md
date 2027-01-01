# Northlight Curling 🥌

An original, complete curling game that plays offline in a desktop browser from static files. Built for the make.fun bounty "Make the best curling game".

## Play
- Open `game/index.html` in Chrome — no network, no build step. Or run the server:
  `node main.ts` (Node 22.18+) then visit http://localhost:8080

## How to play
1. **Aim** with the mouse (dotted line), fine-tune with ←/→.
2. **Power**: hold Space or mouse to charge, release to deliver.
3. **Curl/spin**: A/D keys or the slider — the stone bends as it slows.
4. **Sweep**: hold S (or the Sweep button) while your stone slides. The brush trail melts a path: less friction, straighter line, farther travel.
5. **Rules**: 4 stones each per end, 3 ends, vs AI or 2-player hotseat. Only the team closest to the button scores — one point per stone closer than the opponent's best. End winner throws first next end; the other team holds the hammer (last stone). Stones leaving the sheet are removed. Takeouts via elastic stone-on-stone collisions.

## Features
Top-down sheet with house, hog line and hack · friction + curl physics · elastic collisions with impact particles/shake · sweeping with visible brush trail · AI that draws or attempts takeouts · end/hammer/score HUD · stones-remaining tracker.

## License
MIT
