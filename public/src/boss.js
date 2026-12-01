/* THE HOLLOW KING - a playable three-phase bullet-hell fight.
   The heart is the player. Dodge the king's collection, and gather the silver
   thread motes to break his HP in each movement. */
(function (global) {
  'use strict';

  var A = global.Art;
  var F = global.Font;

  var B = {
    active: false,
    state: 'intro',
    phase: 1,
    hp: 20,
    maxhp: 20,
    bhp: 90,
    bmax: 90,
    heart: { x: 0, y: 0 },
    bullets: [],
    motes: [],
    parts: [],
    inv: 0,
    t: 0,
    shake: 0,
    hitFlash: 0,
    banner: null,
    pattern: 0,
    ptime: 0,
    spawn: 0,
    moteT: 0,
    arena: null,
    api: null,
    deathT: 0,
    thread: 0,
    winT: 0
  };

  var SPEED = 112;
  var HEART_W = 8, HEART_H = 7;

  function N(text) { return { who: '', text: text }; }
  function say(who, text) { return { who: who, text: text }; }

  var PH = {
    1: {
      hp: 80, dmg: 10, music: 'boss1', mote: 0.62,
      patterns: ['toys', 'soldiers', 'hand'],
      card: { num: 'VIII', title: 'THE FIRST MOVEMENT' }
    },
    2: {
      hp: 100, dmg: 10, music: 'boss2', mote: 0.52,
      patterns: ['blades', 'spiral', 'homing'],
      card: { num: 'IX', title: 'THE SECOND MOVEMENT' }
    },
    3: {
      hp: 70, dmg: 10, music: 'boss3', mote: 0.45,
      patterns: ['notes', 'light', 'notes'],
      card: { num: 'X', title: 'THE FINAL MOVEMENT' }
    }
  };

  var INTRO = [
    N('THE SILVER HEART BEAT ONCE IN THE DARK. WREN HELD IT WITHOUT HOLDING IT.'),
    say('KING', 'ANOTHER CHILD.'),
    say('KING', 'DO YOU KNOW WHAT HAPPENS WHEN PEOPLE FORGET?'),
    say('KING', 'THEY LEAVE.'),
    N('THE TOYS ROSE FROM THE FLOOR. THE MUSIC BEGAN.')
  ];

  var PHASE_END = {
    1: [
      say('KING', 'INTERESTING. YOU\'VE LEARNED SOMETHING.'),
      say('KING', 'THEN LET US SEE WHAT ELSE YOU CAN LEARN.')
    ],
    2: [
      say('KING', 'THEY PROMISE TO RETURN, AND THEN THEY LEAVE.'),
      say('KING', 'EVERYTHING THEY ONCE LOVED BECOMES SOMETHING THEY NO LONGER NEED.'),
      say('WARDEN', 'EDWIN...'),
      say('KING', 'DO NOT CALL ME THAT!')
    ],
    3: [
      N('THE MUSIC STOPPED. COMPLETELY.'),
      N('THE KING LOWERED HIS ARMS, AND HIS ENORMOUS BODY BEGAN TO COLLAPSE INWARD.')
    ]
  };

  var PHASE_START = {
    1: null,
    2: [N('THE THRONE ROOM DARKENED. THE MELODY BENEATH THE ORCHESTRA WENT QUIET.')],
    3: [
      N('THE CROWN FELL FROM HIS HEAD AND STRUCK THE FLOOR WITH A TERRIBLE METALLIC SOUND.'),
      say('EDWIN', 'WHY WON\'T YOU LEAVE ME ALONE?')
    ]
  };

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[(Math.random() * list.length) | 0]; }

  function arena() { return B.arena; }

  function clampHeart() {
    var a = arena();
    var hw = HEART_W / 2, hh = HEART_H / 2;
    B.heart.x = Math.max(a.x + hw + 2, Math.min(a.x + a.w - hw - 2, B.heart.x));
    B.heart.y = Math.max(a.y + hh + 2, Math.min(a.y + a.h - hh - 2, B.heart.y));
  }

  /* ---------------- lifecycle ---------------- */
  B.start = function (G, api) {
    B.active = true;
    B.api = api;
    B.arena = api.arena;
    B.t = 0;
    B.phase = 1;
    B.hp = B.maxhp = 24;
    B.bullets = [];
    B.motes = [];
    B.parts = [];
    B.banner = null;
    B.winT = 0;
    B.deathT = 0;
    B.thread = 0;
    B.heart.x = B.arena.x + B.arena.w / 2;
    B.heart.y = B.arena.y + B.arena.h * 0.66;
    B.inv = 1.6;
    B.state = 'intro';
    api.theme('boss1');
    api.dialog(INTRO, function () { B.beginPhase(1); });
  };

  B.beginPhase = function (n) {
    B.phase = n;
    var p = PH[n];
    B.bhp = p.hp;
    B.bmax = p.hp;
    B.bullets = [];
    B.motes = [];
    B.state = 'fight';
    B.pattern = 0;
    B.ptime = 0;
    B.spawn = 0;
    B.moteT = 0.8;
    B.banner = { num: p.card.num, title: p.card.title, t: 0, dur: 1.9 };
    B.api.theme(p.music);
    B.api.shake(7);
    global.Sound.boom();
    B.heart.x = B.arena.x + B.arena.w / 2;
    B.heart.y = B.arena.y + B.arena.h * 0.68;
    B.inv = 1.2;
  };

  B.retry = function () {
    B.hp = B.maxhp;
    B.beginPhase(B.phase);
  };

  B.stop = function () {
    B.active = false;
    B.bullets = [];
    B.motes = [];
    B.parts = [];
  };

  /* ---------------- spawning ---------------- */
  function bullet(o) {
    B.bullets.push(o);
    return o;
  }

  function spawnToy() {
    var a = arena();
    bullet({
      x: rand(a.x + 8, a.x + a.w - 20), y: a.y - 14,
      vx: rand(-16, 16), vy: rand(105, 175), w: 12, h: 12,
      type: 'toy', c: pick(['#c9a24a', '#a8703c', '#8a5a7a', '#6f8a5a'])
    });
  }

  function spawnSoldiers() {
    var a = arena();
    var fromLeft = Math.random() < 0.5;
    var y = rand(a.y + 16, a.y + a.h - 30);
    for (var i = 0; i < 3; i++) {
      bullet({
        x: fromLeft ? a.x - 26 - i * 46 : a.x + a.w + 8 + i * 46,
        y: y, vx: fromLeft ? rand(110, 150) : -rand(110, 150), vy: 0,
        w: 10, h: 18, type: 'soldier', c: '#8d8598'
      });
    }
  }

  function spawnHand() {
    var a = arena();
    var fromLeft = Math.random() < 0.5;
    var h = a.h * rand(0.42, 0.62);
    bullet({
      x: fromLeft ? a.x - 30 : a.x + a.w + 4,
      y: rand(a.y + 4, a.y + a.h - h - 4),
      vx: fromLeft ? 168 : -168, vy: 0,
      w: 26, h: h, type: 'hand', c: '#3a2f4e'
    });
  }

  function spawnBlades() {
    var a = arena();
    var cx = a.x + a.w / 2, cy = a.y + a.h / 2;
    var start = rand(0, Math.PI * 2);
    for (var i = 0; i < 4; i++) {
      bullet({
        x: cx, y: cy, vx: 0, vy: 0, w: 10, h: 10,
        type: 'blade', c: '#c9c0e0',
        orbit: { cx: cx, cy: cy, r: 62, ang: start + i * Math.PI / 2, spd: 1.5, len: 30 }
      });
    }
  }

  function spawnSpiral() {
    var a = arena();
    var cx = a.x + a.w / 2, cy = a.y + a.h / 2;
    var ang = B.t * 2.1;
    bullet({
      x: cx, y: cy, vx: Math.cos(ang) * 92, vy: Math.sin(ang) * 92,
      w: 7, h: 7, type: 'spark', c: '#a98ae0'
    });
  }

  function spawnHoming() {
    var a = arena();
    for (var i = 0; i < 3; i++) {
      var side = (i + (Math.random() < 0.5 ? 0 : 1)) % 4;
      var x = side === 0 ? a.x - 10 : side === 1 ? a.x + a.w + 10 : rand(a.x, a.x + a.w);
      var y = side === 2 ? a.y - 10 : side === 3 ? a.y + a.h + 10 : rand(a.y, a.y + a.h);
      bullet({
        x: x, y: y, vx: 0, vy: 0, w: 11, h: 11, type: 'chase', c: '#c07a5a',
        homing: 1, speed: 74, life: 4.2
      });
    }
  }

  function spawnNote() {
    var a = arena();
    bullet({
      x: rand(a.x + 10, a.x + a.w - 22), y: a.y - 12,
      vx: rand(-14, 14), vy: rand(62, 88), w: 12, h: 12,
      type: 'note', c: pick(['#ffe9a8', '#f2e2a0', '#d8c8ff'])
    });
  }

  function spawnLight() {
    var a = arena();
    bullet({
      x: rand(a.x + 10, a.x + a.w - 10), y: a.y + a.h + 10,
      vx: rand(-10, 10), vy: -rand(48, 72), w: 8, h: 8,
      type: 'light', c: '#ffd7a0'
    });
  }

  function spawnMote() {
    var a = arena();
    var tries = 0, x, y;
    do {
      x = rand(a.x + 18, a.x + a.w - 18);
      y = rand(a.y + 18, a.y + a.h - 18);
      tries++;
    } while (tries < 12 && Math.hypot(x - B.heart.x, y - B.heart.y) < 46);
    B.motes.push({ x: x, y: y, life: 6.5, t: Math.random() * 6 });
  }

  function spawnFor(name) {
    if (name === 'toys') spawnToy();
    else if (name === 'soldiers') spawnSoldiers();
    else if (name === 'hand') spawnHand();
    else if (name === 'blades') spawnBlades();
    else if (name === 'spiral') spawnSpiral();
    else if (name === 'homing') spawnHoming();
    else if (name === 'notes') spawnNote();
    else if (name === 'light') spawnLight();
  }

  var CADENCE = {
    toys: 0.30, soldiers: 1.5, hand: 2.1,
    blades: 2.8, spiral: 0.19, homing: 1.6,
    notes: 0.62, light: 0.75
  };

  var PATTERN_LEN = {
    toys: 4.4, soldiers: 4.2, hand: 5.0,
    blades: 5.0, spiral: 3.4, homing: 4.2,
    notes: 5.0, light: 4.6
  };

  /* ---------------- fighting ---------------- */
  function damage(amount) {
    B.bhp = Math.max(0, B.bhp - amount);
    B.hitFlash = 0.22;
    B.shake = Math.max(B.shake, 3.2);
    global.Sound.bossHit();
    for (var i = 0; i < 10; i++) {
      B.parts.push({
        x: B.heart.x, y: B.heart.y,
        vx: rand(-70, 70), vy: rand(-90, 20),
        life: rand(0.3, 0.7), c: '#ffd166', s: 2
      });
    }
    if (B.bhp <= 0) finishPhase();
  }

  function finishPhase() {
    B.state = 'talk';
    B.bullets = [];
    B.motes = [];
    B.shake = 6;
    global.Sound.boom();
    var next = B.phase + 1;
    B.api.dialog(PHASE_END[B.phase], function () {
      if (next > 3) {
        B.state = 'won';
        B.banner = null;
        B.api.done();
        return;
      }
      if (PHASE_START[next] && PHASE_START[next].length) {
        B.api.dialog(PHASE_START[next], function () { B.beginPhase(next); });
      } else {
        B.beginPhase(next);
      }
    });
  }

  function hurt() {
    if (B.inv > 0 || B.state !== 'fight') return;
    B.hp -= 4;
    B.inv = 1.25;
    B.shake = Math.max(B.shake, 5);
    B.hitFlash = 0.3;
    global.Sound.hit();
    if (B.hp <= 0) {
      B.hp = 0;
      B.state = 'dead';
      B.deathT = 0;
      B.bullets = [];
      B.motes = [];
      global.Sound.boom();
    }
  }

  function hitTest(b) {
    var hx = B.heart.x - HEART_W / 2, hy = B.heart.y - HEART_H / 2;
    return hx < b.x + b.w && hx + HEART_W > b.x && hy < b.y + b.h && hy + HEART_H > b.y;
  }

  /* ---------------- update ---------------- */
  B.update = function (dt, G, move) {
    B.t += dt;
    if (B.shake > 0) B.shake = Math.max(0, B.shake - dt * 22);
    if (B.hitFlash > 0) B.hitFlash = Math.max(0, B.hitFlash - dt);
    if (B.banner) {
      B.banner.t += dt;
      if (B.banner.t >= B.banner.dur) B.banner = null;
    }
    if (B.state === 'dead') {
      B.deathT += dt;
      return;
    }
    if (G.dialog) return;
    if (B.state !== 'fight') return;

    B.inv = Math.max(0, B.inv - dt);

    if (move && (move.x || move.y)) {
      B.heart.x += move.x * SPEED * dt;
      B.heart.y += move.y * SPEED * dt;
      clampHeart();
      if (Math.random() < dt * 10) {
        B.parts.push({ x: B.heart.x, y: B.heart.y + 4, vx: rand(-14, 14), vy: rand(-24, -6), life: 0.4, c: '#ff8fa0', s: 1 });
      }
    }

    /* attack sequencer */
    var p = PH[B.phase];
    B.ptime += dt;
    var name = p.patterns[B.pattern % p.patterns.length];
    if (B.ptime > PATTERN_LEN[name]) {
      B.ptime = 0;
      B.spawn = 0;
      B.pattern++;
    }
    B.spawn -= dt;
    if (B.spawn <= 0) {
      spawnFor(name);
      B.spawn = CADENCE[name] * (B.phase === 3 ? 1.15 : 1);
    }

    /* thread motes: the only way to hurt him */
    B.moteT -= dt;
    if (B.moteT <= 0) {
      spawnMote();
      B.moteT = p.mote * (0.85 + Math.random() * 0.4);
    }

    var a = arena(), i, b;
    for (i = B.bullets.length - 1; i >= 0; i--) {
      b = B.bullets[i];
      if (b.orbit) {
        b.orbit.ang += b.orbit.spd * dt;
        b.x = b.orbit.cx + Math.cos(b.orbit.ang) * b.orbit.r - b.w / 2;
        b.y = b.orbit.cy + Math.sin(b.orbit.ang) * b.orbit.r - b.h / 2;
      } else {
        if (b.homing) {
          var dx = B.heart.x - (b.x + b.w / 2), dy = B.heart.y - (b.y + b.h / 2);
          var d = Math.hypot(dx, dy) || 1;
          b.vx += (dx / d) * 80 * dt;
          b.vy += (dy / d) * 80 * dt;
          var sp = Math.hypot(b.vx, b.vy) || 1;
          b.vx = b.vx / sp * b.speed;
          b.vy = b.vy / sp * b.speed;
          b.life -= dt;
          if (b.life <= 0) { B.bullets.splice(i, 1); continue; }
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }
      var m = 46;
      if (b.x < a.x - m || b.x > a.x + a.w + m || b.y < a.y - m || b.y > a.y + a.h + m) {
        B.bullets.splice(i, 1);
        continue;
      }
      if (hitTest(b)) {
        hurt();
        if (B.state !== 'fight') break;
        if (b.type !== 'hand') { B.bullets.splice(i, 1); continue; }
      }
    }

    for (i = B.motes.length - 1; i >= 0; i--) {
      var m2 = B.motes[i];
      if (!m2) continue;
      m2.life -= dt;
      m2.t += dt;
      if (m2.life <= 0) { B.motes.splice(i, 1); continue; }
      if (Math.hypot(m2.x - B.heart.x, m2.y - B.heart.y) < 13) {
        B.motes.splice(i, 1);
        B.thread += 1;
        global.Sound.mote();
        damage(PH[B.phase].dmg);
        if (B.state !== 'fight') break;
      }
    }

    for (i = B.parts.length - 1; i >= 0; i--) {
      var q = B.parts[i];
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.vy += 90 * dt;
      q.life -= dt;
      if (q.life <= 0) B.parts.splice(i, 1);
    }
  };

  B.press = function (a, G) {
    if (B.state === 'dead') {
      if (a === 'act' || a === 'menu') { B.retry(); }
      return;
    }
    if (G.dialog) return;
  };

  /* ---------------- drawing ---------------- */
  function kingSilhouette(c, x, y, w, h) {
    var phase = B.phase;
    var glowC = phase === 3 ? '#ffd7a0' : '#6a5a8e';
    A.glow(c, x + w / 2, y + h * 0.45, w * 0.42, glowC, 0.03);
    c.globalAlpha = phase === 3 ? 0.30 : 0.5;
    A.px(c, x + w * 0.28, y + h * 0.30, w * 0.44, h * 0.62, '#0c0a14');
    A.px(c, x + w * 0.20, y + h * 0.42, w * 0.60, h * 0.34, '#0c0a14');
    A.px(c, x + w * 0.34, y + h * 0.18, w * 0.32, h * 0.22, '#0c0a14');
    c.globalAlpha = 1;
    if (phase === 3) {
      A.px(c, x + w * 0.44, y + h * 0.46, w * 0.12, h * 0.20, '#241a16');
      A.px(c, x + w * 0.40, y + h * 0.42, w * 0.20, h * 0.10, '#2e2119');
    } else {
      var eyes = 5;
      for (var i = 0; i < eyes; i++) {
        var ex = x + w * (0.34 + i * 0.08);
        var ey = y + h * (0.34 + (i % 2) * 0.05);
        c.globalAlpha = 0.55 + 0.35 * Math.sin(B.t * 3 + i);
        A.px(c, ex, ey, 3, 3, '#ffcf5c');
      }
      c.globalAlpha = 1;
      for (var k = 0; k < 7; k++) {
        A.px(c, x + w * (0.30 + k * 0.06), y + h * 0.24 - (k % 3) * 4, 4, 10, '#5b4a7a');
      }
    }
  }

  function drawBullet(c, b) {
    if (b.type === 'toy') {
      A.px(c, b.x, b.y, b.w, b.h, b.c);
      A.px(c, b.x + 2, b.y + 2, 3, 3, 'rgba(255,255,255,0.35)');
    } else if (b.type === 'soldier') {
      A.px(c, b.x, b.y, b.w, b.h, b.c);
      A.px(c, b.x + 2, b.y + 3, 6, 4, '#2a2634');
      A.px(c, b.x + 1, b.y + b.h - 4, 8, 2, '#5a5468');
    } else if (b.type === 'hand') {
      c.globalAlpha = 0.85;
      A.px(c, b.x, b.y, b.w, b.h, b.c);
      c.globalAlpha = 1;
      for (var i = 0; i < 4; i++) A.px(c, b.x + 2 + i * 6, b.y + 6, 3, b.h - 12, 'rgba(160,140,200,0.25)');
    } else if (b.type === 'blade') {
      c.save();
      c.translate(b.x, b.y);
      c.rotate(b.orbit ? b.orbit.ang : 0);
      A.px(c, -6, -3, 40, 6, '#c9c0e0');
      A.px(c, 30, -4, 8, 8, '#ffffff');
      c.restore();
    } else if (b.type === 'note') {
      A.px(c, b.x + 2, b.y, 8, 7, b.c);
      A.px(c, b.x + 8, b.y, 2, 12, b.c);
      A.px(c, b.x + 1, b.y + 5, 3, 4, b.c);
    } else if (b.type === 'light') {
      A.glow(c, b.x + 4, b.y + 4, 9, '#ffd7a0', 0.10);
      A.px(c, b.x, b.y, b.w, b.h, b.c);
    } else if (b.type === 'chase') {
      A.px(c, b.x + 1, b.y, b.w - 2, b.h, b.c);
      A.px(c, b.x, b.y + 2, b.w, b.h - 4, b.c);
      A.px(c, b.x + 3, b.y + 3, 3, 3, '#ffe1c0');
    } else {
      A.px(c, b.x, b.y, b.w, b.h, b.c);
    }
  }

  B.draw = function (c, G, ui) {
    var a = arena();
    var off = B.shake > 0 ? B.shake : 0;
    var sx = off ? rand(-off, off) : 0;
    var sy = off ? rand(-off, off) : 0;

    c.save();
    c.translate(sx, sy);

    /* the arena floor */
    A.panel(c, a.x - 6, a.y - 6, a.w + 12, a.h + 12, 'rgba(10,8,18,0.92)', B.hitFlash > 0 ? '#ff8fa0' : 'rgba(140,120,190,0.85)');
    A.px(c, a.x, a.y, a.w, a.h, '#0b0812');
    kingSilhouette(c, a.x, a.y, a.w, a.h);

    var i;
    for (i = 0; i < B.motes.length; i++) {
      var m = B.motes[i];
      var pulse = 0.7 + 0.3 * Math.sin(m.t * 6);
      c.globalAlpha = Math.min(1, m.life) * pulse;
      A.glow(c, m.x, m.y, 14, '#cfe0ff', 0.09);
      A.px(c, m.x - 1, m.y - 5, 2, 10, '#e8f0ff');
      A.px(c, m.x - 5, m.y - 1, 10, 2, '#e8f0ff');
      c.globalAlpha = 1;
    }
    for (i = 0; i < B.bullets.length; i++) drawBullet(c, B.bullets[i]);

    for (i = 0; i < B.parts.length; i++) {
      var q = B.parts[i];
      A.px(c, q.x, q.y, q.s || 2, q.s || 2, q.c);
    }

    if (B.state !== 'dead') {
      var blink = B.inv > 0 && Math.floor(B.t * 12) % 2 === 0;
      if (!blink) {
        A.heart(c, B.heart.x - HEART_W / 2, B.heart.y - HEART_H / 2, 1, B.phase === 3 ? '#ffd166' : '#ff5a6e');
        A.heart(c, B.heart.x - HEART_W / 2, B.heart.y - HEART_H / 2, 1, 'rgba(255,255,255,0.25)');
      }
    }
    c.restore();

    /* boss name and its health */
    var barW = a.w;
    F.draw(c, 'THE HOLLOW KING', a.x, a.y - 34, { color: B.phase === 3 ? '#ffd7a0' : '#c9b8e8', scale: 2 });
    A.px(c, a.x, a.y - 18, barW, 10, 'rgba(30,24,46,0.95)');
    A.px(c, a.x + 1, a.y - 17, Math.max(0, (barW - 2) * (B.bhp / B.bmax)), 8, B.phase === 3 ? '#ffd166' : '#a98ae0');
    /* phase pips */
    for (i = 0; i < 3; i++) {
      var px2 = a.x + barW - 26 + i * 8;
      A.px(c, px2, a.y - 30, 5, 5, i < B.phase ? '#ffd166' : 'rgba(120,110,150,0.4)');
    }

    /* the player's health, inside the arena so it is never covered */
    var ph = ui.portrait ? 26 : 22;
    var hpW = Math.min(a.w - 12, ui.portrait ? 176 : 190);
    var hx0 = a.x + 6, hy0 = a.y + a.h - ph - 6;
    A.panel(c, hx0, hy0, hpW, ph, 'rgba(10,8,18,0.85)', 'rgba(130,118,160,0.55)');
    A.heart(c, hx0 + 6, hy0 + ph / 2 - 3, 1, '#ff5a6e');
    A.px(c, hx0 + 20, hy0 + ph / 2 - 3, hpW - 28, 7, 'rgba(46,38,62,0.95)');
    A.px(c, hx0 + 21, hy0 + ph / 2 - 2, Math.max(0, (hpW - 30) * (B.hp / B.maxhp)), 5, B.hp > 8 ? '#8ee08a' : '#ff6b6b');

    /* the movement banner */
    if (B.banner) {
      var bt = B.banner;
      var fade = bt.t < 0.2 ? bt.t / 0.2 : (bt.t > bt.dur - 0.4 ? Math.max(0, (bt.dur - bt.t) / 0.4) : 1);
      c.globalAlpha = Math.min(1, fade);
      A.px(c, a.x, a.y + a.h * 0.44, a.w, 2, 'rgba(255,209,102,0.7)');
      F.draw(c, bt.num, a.x + a.w / 2, a.y + a.h * 0.24, { color: '#ffd166', align: 'center', scale: 4 });
      F.draw(c, bt.title, a.x + a.w / 2, a.y + a.h * 0.50, { color: '#f2e8d5', align: 'center', scale: 2 });
      c.globalAlpha = 1;
    }

    if (B.state === 'dead') {
      c.fillStyle = 'rgba(6,4,10,0.82)';
      c.fillRect(a.x, a.y, a.w, a.h);
      F.draw(c, 'THE THREAD SLIPS', a.x + a.w / 2, a.y + a.h * 0.38, { color: '#ff8fa0', align: 'center', scale: 2 });
      if (Math.floor(B.t * 2) % 2 === 0) {
        F.draw(c, 'TAP TO TRY AGAIN', a.x + a.w / 2, a.y + a.h * 0.52, { color: '#ffd166', align: 'center', scale: 2 });
      }
    }
  };

  global.Boss = B;
})(window);
