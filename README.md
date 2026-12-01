# Understory

A fantasy adventure about a girl exploring a mysterious underground world and confronting its forgotten secrets.

**Play it:** <https://imr0ngit.github.io/Understory/>

## About

Wren falls down the well behind her grandmother's house on a Tuesday, and finds a world underneath: a forest that grows upside down, a coat with no person in it, a village of little things, a warden with forty keys, and something enormous beneath the house that has been collecting everything children forget.

Explore the underground, meet unusual characters, uncover forgotten memories, and face the Hollow King in a multi-phase boss battle.

## Features

- Atmospheric underground world
- Story-driven exploration
- Unique characters and encounters
- Multi-phase boss battle — a real three-movement bullet-hell fight, not a cutscene
- Every line read aloud: a narrator's voice for the story, and each character in their own
- Plays offline once it has been opened, and installs to a home screen
- Landscape on a laptop, 9:16 on a phone, switching by itself when the window changes shape

## Play

Open <https://imr0ngit.github.io/Understory/> on a phone or a laptop. It is plain HTML, CSS and JavaScript, so it also runs from a local server with no build step and no dependencies:

```sh
python3 -m http.server 3000 --directory public
```

then open <http://localhost:3000>.

## How it plays

- **Phone (upright)** — joystick bottom-left, ACT bottom-right.
- **Laptop / tablet (wide)** — landscape 640x360 with the dialogue along the bottom.
- Arrow keys or WASD also walk; Enter, Space or E is ACT; Esc opens the menu.
- Pause → **SAVE CODE** gives a four-digit code; **LOAD** on the title screen takes it back.
- The speaker button mutes music and voices together.

## Files

```
public/
  index.html            the page, the canvas and the service worker hook-up
  style.css             full-bleed pixel scaling, no tap highlight
  sw.js                 offline cache
  manifest.webmanifest  installable app manifest
  icon.svg
  src/font.js           5x7 bitmap font
  src/audio.js          Web Audio chip music, sound effects, spoken voices
  src/art.js            sprites, icons, joystick, panels
  src/world.js          the ten rooms, drawn for tall or wide screens
  src/story.js          the story, the characters and the map
  src/boss.js           the Hollow King fight
  src/game.js           engine: layout, dialogue, saves, chapters, boss scene
worker.js               static Worker that serves public/
wrangler.jsonc          local Workers preview config
sites.json              deployment manifest
```

## Status

- Playable start to finish: the prologue, thirteen chapters, the Hollow King's three movements, and the ending.
