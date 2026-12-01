/* THE UNDERSTORY - engine.
   Two layouts: a phone held upright (360x640) and a laptop (640x360).
   Chapters, Joystick, spoken voices, save codes, and the Hollow King fight. */
(function () {
  'use strict';

  var canvas = document.getElementById('screen');
  var ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  var doc = document;
  var win = window;

  var G = {
    scene: 'title',
    t: 0,
    room: 0,
    player: { x: 0, y: 0, dir: 'down', walk: 0 },
    mercy: 0,
    struck: 0,
    items: [],
    flags: {},
    dialog: null,
    dialogEnd: null,
    particles: [],
    toast: { text: '', t: 0 },
    fade: 1,
    fadeDir: -1,
    pending: null,
    card: null,
    pendingLines: null,
    menuIndex: 0,
    help: false,
    pauseIndex: 0,
    saveView: false,
    musicOn: true,
    loadDigits: ['', '', '', ''],
    loadIndex: 0,
    loadError: '',
    endingIndex: 0,
    audioStarted: false,
    shake: 0,
    bossOn: false
  };

  /* ---------------- layout ---------------- */
  var UI = { portrait: true, w: 360, h: 640 };

  function buildUI(portrait) {
    UI.portrait = portrait;
    UI.w = portrait ? 360 : 640;
    UI.h = portrait ? 640 : 360;
    canvas.width = UI.w;
    canvas.height = UI.h;

    if (portrait) {
      UI.box = { x: 8, y: 456, w: 344, h: 172 };
      UI.pad = 22;
      UI.wrap = 24;
      UI.maxLines = 6;
      UI.act = { x: 246, y: 520, w: 96, h: 72 };
      UI.stick = { cx: 76, cy: 556, r: 48, max: 30 };
      UI.sound = { x: 250, y: 8, w: 30, h: 30 };
      UI.full = { x: 286, y: 8, w: 30, h: 30 };
      UI.arena = { x: 16, y: 196, w: 328, h: 224 };
      UI.titleBtn = [
        { label: 'START', x: 54, y: 386, w: 252, h: 48 },
        { label: 'LOAD', x: 54, y: 446, w: 252, h: 48 },
        { label: 'HOW TO PLAY', x: 54, y: 506, w: 252, h: 48 }
      ];
      UI.card = { label: 188, num: 210, numScale: 6, line: 272, title: 290, wrap: 18, hint: 566 };
      UI.helpBack = { label: 'BACK', x: 104, y: 500, w: 152, h: 44 };
      UI.pauseBtn = [
        { label: 'RESUME', x: 50, y: 266, w: 260, h: 48 },
        { label: 'SAVE CODE', x: 50, y: 322, w: 260, h: 48 },
        { label: 'TITLE', x: 50, y: 378, w: 260, h: 48 }
      ];
      UI.saveBack = { label: 'BACK', x: 92, y: 428, w: 152, h: 44 };
      UI.endBtn = [
        { label: 'PLAY AGAIN', x: 20, y: 424, w: 158, h: 48 },
        { label: 'TITLE', x: 182, y: 424, w: 158, h: 48 }
      ];
      UI.key = function (i) {
        var col = i % 3, row = (i / 3) | 0;
        return { x: 34 + col * 100, y: 218 + row * 56, w: 92, h: 50 };
      };
      UI.load = { title: 40, sub: 88, digitsY: 140, errY: 448, back: { x: 14, y: 470, w: 128, h: 44 } };
      UI.title = { the: 92, name: 128, sub: 214, subWrap: 28, wrenX: 34, wrenY: 286, mothX: 274, mothY: 286, hint: 584, hint2: 602 };
    } else {
      UI.box = { x: 16, y: 242, w: 608, h: 110 };
      UI.pad = 26;
      UI.wrap = 44;
      UI.maxLines = 4;
      UI.act = { x: 512, y: 246, w: 104, h: 84 };
      UI.stick = { cx: 92, cy: 282, r: 54, max: 34 };
      UI.sound = { x: 552, y: 8, w: 32, h: 32 };
      UI.full = { x: 592, y: 8, w: 32, h: 32 };
      UI.arena = { x: 120, y: 70, w: 400, h: 172 };
      UI.titleBtn = [
        { label: 'START', x: 210, y: 196, w: 220, h: 40 },
        { label: 'LOAD', x: 210, y: 244, w: 220, h: 40 },
        { label: 'HOW TO PLAY', x: 210, y: 292, w: 220, h: 40 }
      ];
      UI.card = { label: 96, num: 122, numScale: 5, line: 214, title: 232, wrap: 30, hint: 312 };
      UI.helpBack = { label: 'BACK', x: 250, y: 306, w: 140, h: 36 };
      UI.pauseBtn = [
        { label: 'RESUME', x: 190, y: 128, w: 260, h: 40 },
        { label: 'SAVE CODE', x: 190, y: 176, w: 260, h: 40 },
        { label: 'TITLE', x: 190, y: 224, w: 260, h: 40 }
      ];
      UI.saveBack = { label: 'BACK', x: 240, y: 290, w: 160, h: 38 };
      UI.endBtn = [
        { label: 'PLAY AGAIN', x: 120, y: 286, w: 180, h: 40 },
        { label: 'TITLE', x: 340, y: 286, w: 180, h: 40 }
      ];
      UI.key = function (i) {
        var col = i % 3, row = (i / 3) | 0;
        return { x: 176 + col * 100, y: 176 + row * 56, w: 88, h: 46 };
      };
      UI.load = { title: 26, sub: 74, digitsY: 106, errY: 344, back: { x: 24, y: 318, w: 132, h: 36 } };
      UI.title = { the: 34, name: 64, sub: 128, subWrap: 44, wrenX: 126, wrenY: 178, mothX: 470, mothY: 150, hint: 342, hint2: 342 };
    }
    UI.lineH = 20;
    UI.small = UI.portrait ? 1 : 1;
  }

  function fit() {
    var vw = win.innerWidth || UI.w;
    var vh = win.innerHeight || UI.h;
    var s = Math.min(vw / UI.w, vh / UI.h);
    if (!isFinite(s) || s <= 0) s = 1;
    canvas.style.width = Math.floor(UI.w * s) + 'px';
    canvas.style.height = Math.floor(UI.h * s) + 'px';
  }

  function wantPortrait() {
    return (win.innerHeight || 640) >= (win.innerWidth || 360);
  }

  buildUI(wantPortrait());
  Art.setView(UI.w, UI.h);
  fit();

  var resizeTimer = null;
  win.addEventListener('resize', function () {
    fit();
    if (resizeTimer) win.clearTimeout(resizeTimer);
    resizeTimer = win.setTimeout(function () {
      if (wantPortrait() === UI.portrait) return;
      var wasRoom = G.room;
      var scene = G.scene;
      buildUI(wantPortrait());
      Art.setView(UI.w, UI.h);
      fit();
      G.dialog = null;
      G.dialogEnd = null;
      G.card = null;
      G.pendingLines = null;
      Boss.stop();
      G.bossOn = false;
      if (scene === 'play' || scene === 'boss' || scene === 'pause') {
        G.scene = 'play';
        enterRoom(wasRoom, World.rooms[wasRoom].spawn);
      }
    }, 260);
  });

  function isFullscreen() {
    return !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  }

  function toggleFullscreen() {
    var el = doc.documentElement || doc.body || canvas;
    if (!isFullscreen()) {
      var req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
      if (req) {
        try {
          var p = req.call(el);
          if (p && p.catch) p.catch(function () {});
        } catch (e) { /* not available */ }
      }
    } else {
      var exit = doc.exitFullscreen || doc.webkitExitFullscreen;
      if (exit) {
        try { exit.call(doc); } catch (e2) { /* ignore */ }
      }
    }
    win.setTimeout(fit, 160);
  }

  if (doc.addEventListener) {
    doc.addEventListener('fullscreenchange', function () { win.setTimeout(fit, 60); });
    doc.addEventListener('webkitfullscreenchange', function () { win.setTimeout(fit, 60); });
  }

  function rx(f) { return f * UI.w; }
  function ry(f) { return f * UI.h; }

  /* ---------------- state helpers ---------------- */
  G.theme = function (name) { Sound.setTheme(name); };
  G.fx = {
    sparkle: function (x, y) {
      burst(x, y, '#ffd166', 18, 90, 70, 1);
      burst(x, y, '#fff6cf', 10, 50, 60, 1);
    },
    dust: function (x, y) {
      burst(x, y, '#8d8598', 22, 100, 50, -1);
      burst(x, y, '#565068', 14, 70, 40, -1);
    }
  };

  function burst(x, y, color, count, spread, lift, dir) {
    for (var i = 0; i < count; i++) {
      G.particles.push({
        x: x + (Math.random() - 0.5) * 16,
        y: y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * spread,
        vy: -Math.random() * lift * (dir > 0 ? 1 : 0.4) + (dir > 0 ? 0 : 12),
        life: 0.5 + Math.random() * 0.8,
        c: color,
        s: Math.random() < 0.4 ? 3 : 2
      });
    }
  }

  function overlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  function hit(px, py, r) {
    return px >= r.x && py >= r.y && px <= r.x + r.w && py <= r.y + r.h;
  }
  function room() { return World.rooms[G.room]; }
  function clearHeld() { stick.id = null; stick.active = false; stick.kx = 0; stick.ky = 0; }

  /* ---------------- audio bootstrap ---------------- */
  function audioInit() {
    Sound.init();
    Sound.resume();
    if (!G.audioStarted) {
      G.audioStarted = true;
      Sound.setTheme(G.scene === 'title' ? 'title' : (room().theme || 'forest'));
    }
  }
  win.addEventListener('pointerdown', audioInit);
  win.addEventListener('keydown', audioInit);
  win.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  doc.addEventListener('visibilitychange', function () {
    if (doc.hidden) Sound.stopVoice();
  });

  /* ---------------- input ---------------- */
  var held = { left: false, right: false, up: false, down: false };
  var KEY = {
    ArrowLeft: 'left', a: 'left', A: 'left',
    ArrowRight: 'right', d: 'right', D: 'right',
    ArrowUp: 'up', w: 'up', W: 'up',
    ArrowDown: 'down', s: 'down', S: 'down',
    Enter: 'act', ' ': 'act', e: 'act', E: 'act', z: 'act', Z: 'act',
    Escape: 'menu', x: 'menu', X: 'menu'
  };

  win.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Enter' || e.key.indexOf('Arrow') === 0) e.preventDefault();
    if (e.repeat) return;
    if (/^[0-9]$/.test(e.key) && G.scene === 'load') { press('digit:' + e.key); return; }
    var a = KEY[e.key];
    if (!a) return;
    if (held[a] !== undefined) held[a] = true;
    press(a);
  });
  win.addEventListener('keyup', function (e) {
    var a = KEY[e.key];
    if (!a) return;
    if (held[a] !== undefined) held[a] = false;
  });
  win.addEventListener('blur', function () {
    held.left = held.right = held.up = held.down = false;
    clearHeld();
  });

  var stick = { id: null, active: false, kx: 0, ky: 0, ox: 0, oy: 0 };

  function toCanvas(e) {
    var r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * UI.w, y: (e.clientY - r.top) / r.height * UI.h };
  }

  function canWalk() {
    return (G.scene === 'play' || G.scene === 'boss') && !G.dialog && !G.card;
  }

  canvas.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    var p = toCanvas(e);
    if (hit(p.x, p.y, UI.sound)) { toggleSound(); return; }
    if (hit(p.x, p.y, UI.full)) { toggleFullscreen(); return; }

    if (canWalk()) {
      var d = Math.hypot(p.x - UI.stick.cx, p.y - UI.stick.cy);
      if (d <= UI.stick.r + 26) {
        stick.id = e.pointerId;
        stick.active = true;
        stick.ox = p.x;
        stick.oy = p.y;
        updateStick(p.x, p.y);
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        return;
      }
    }
    if (G.scene === 'play' && hit(p.x, p.y, UI.act)) {
      press('act');
      return;
    }
    click(p.x, p.y);
  });

  function updateStick(x, y) {
    var dx = x - UI.stick.cx, dy = y - UI.stick.cy;
    var d = Math.hypot(dx, dy);
    if (d > UI.stick.max) {
      dx = dx / d * UI.stick.max;
      dy = dy / d * UI.stick.max;
    }
    stick.kx = dx;
    stick.ky = dy;
  }

  canvas.addEventListener('pointermove', function (e) {
    if (e.pointerId !== stick.id) return;
    var p = toCanvas(e);
    updateStick(p.x, p.y);
  });

  function releasePointer(e) {
    if (e.pointerId !== stick.id) return;
    stick.id = null;
    stick.active = false;
    stick.kx = 0;
    stick.ky = 0;
  }
  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);

  function stickVector() {
    if (!stick.active) return { x: 0, y: 0 };
    var m = Math.hypot(stick.kx, stick.ky) / UI.stick.max;
    if (m < 0.16) return { x: 0, y: 0 };
    var k = Math.min(1, m);
    return { x: (stick.kx / UI.stick.max) * k, y: (stick.ky / UI.stick.max) * k };
  }

  function moveVector() {
    var v = stickVector();
    var dx = v.x, dy = v.y;
    if (held.left) dx -= 1;
    if (held.right) dx += 1;
    if (held.up) dy -= 1;
    if (held.down) dy += 1;
    var mag = Math.hypot(dx, dy);
    if (mag > 1) { dx /= mag; dy /= mag; }
    return { x: dx, y: dy };
  }

  /* ---------------- dialogue ---------------- */
  function startDialog(lines, onEnd) {
    if (!lines || !lines.length) {
      if (onEnd) onEnd();
      return;
    }
    G.dialog = { lines: lines.slice(), i: 0, shown: 0, choosing: false, options: null, prompt: '', sel: 0, rects: [], blip: 0 };
    G.dialogEnd = onEnd || null;
    stepDialog();
  }

  function speak(L) {
    if (!L || !L.text) return;
    if (L.who) Sound.say(L.who, L.text);
    else Sound.say('NARRATOR', L.text);
  }

  function stepDialog() {
    var d = G.dialog;
    if (!d) return;
    for (;;) {
      if (d.i >= d.lines.length) { endDialog(); return; }
      var L = d.lines[d.i];
      if (L && L.action) { L.action(G); d.i++; continue; }
      if (L && L.choice) {
        Sound.stopVoice();
        d.choosing = true;
        d.options = L.options;
        d.prompt = L.prompt || '';
        d.sel = 0;
        d.rects = [];
        return;
      }
      d.choosing = false;
      d.options = null;
      d.shown = 0;
      speak(L);
      return;
    }
  }

  function endDialog() {
    Sound.stopVoice();
    G.dialog = null;
    var cb = G.dialogEnd;
    G.dialogEnd = null;
    if (cb) cb();
  }

  function chooseOption(i) {
    var d = G.dialog;
    if (!d || !d.options || !d.options[i]) return;
    var opt = d.options[i];
    var insert = opt.lines ? opt.lines.slice() : [];
    Sound.stopVoice();
    d.choosing = false;
    d.options = null;
    d.rects = [];
    d.lines.splice.apply(d.lines, [d.i, 1].concat(insert));
    if (opt.action) opt.action(G);
    stepDialog();
  }

  /* ---------------- rooms ---------------- */
  function resolveRoom(r) {
    var npcs = [], exits = [], zones = [], i;
    for (i = 0; i < (r.npcs || []).length; i++) {
      var n = r.npcs[i];
      npcs.push({
        id: n.id, art: n.art, type: n.type, w: n.w, h: n.h,
        x: rx(n.x), y: ry(n.y), script: n.script, visible: n.visible
      });
    }
    for (i = 0; i < (r.exits || []).length; i++) {
      var e = r.exits[i];
      exits.push({
        x: rx(e.x), y: ry(e.y), w: e.w * UI.w, h: e.h * UI.h,
        to: e.to, spawn: e.spawn, need: e.need, blocked: e.blocked
      });
    }
    for (i = 0; i < (r.zones || []).length; i++) {
      var z = r.zones[i];
      zones.push({ x: rx(z.x), y: ry(z.y), w: z.w * UI.w, h: z.h * UI.h, once: z.once, script: z.script });
    }
    return { npcs: npcs, exits: exits, zones: zones };
  }

  function spawnPoint(sp) {
    return { x: rx(sp.x), y: ry(sp.y), dir: sp.dir || 'down', walk: 0 };
  }

  function enterRoom(index, spawn) {
    G.room = index;
    var r = room();
    G.data = resolveRoom(r);
    G.player = spawnPoint(spawn || r.spawn);
    Sound.stopVoice();
    Sound.setTheme(r.theme || 'forest');
    var key = String(index);
    G.dialog = null;
    G.dialogEnd = null;
    G.card = null;
    G.pendingLines = null;
    G.bossOn = false;
    Boss.stop();
    G.fadeDir = -1;
    G.fade = 1;

    var afterIntro = function () {
      if (r.boss) {
        if (G.flags.bossDone) afterBoss();
        else startBoss();
      }
    };

    if (r.chapter && !G.flags['card_' + key]) {
      G.flags['card_' + key] = true;
      G.card = { num: r.chapter.num, title: r.chapter.title, t: 0, dur: 3.6 };
      if (r.intro && r.intro.length && !G.flags['intro_' + key]) {
        G.flags['intro_' + key] = true;
        G.pendingLines = r.intro;
        G.pendingAfter = afterIntro;
      } else {
        G.pendingAfter = afterIntro;
      }
    } else if (r.intro && r.intro.length && !G.flags['intro_' + key]) {
      G.flags['intro_' + key] = true;
      startDialog(r.intro, afterIntro);
    } else {
      afterIntro();
    }
  }

  function startTransition(to, spawn) {
    Sound.stopVoice();
    G.fadeDir = 1;
    G.pending = { to: to, spawn: spawn };
  }

  function updateFade(dt) {
    if (G.fadeDir > 0) {
      G.fade += dt * 4;
      if (G.fade >= 1) {
        G.fade = 1;
        var p = G.pending;
        G.pending = null;
        if (p) enterRoom(p.to, p.spawn);
        else G.fadeDir = -1;
      }
    } else if (G.fadeDir < 0) {
      G.fade -= dt * 4;
      if (G.fade <= 0) { G.fade = 0; G.fadeDir = 0; }
    }
  }

  /* ---------------- the hollow king ---------------- */
  function startBoss() {
    G.scene = 'boss';
    G.bossOn = true;
    G.dialog = null;
    clearHeld();
    Boss.start(G, {
      arena: UI.arena,
      dialog: function (lines, cb) { startDialog(lines, cb); },
      theme: function (name) { Sound.setTheme(name); },
      shake: function (n) { G.shake = n; },
      done: function () { winBoss(); }
    });
  }

  function winBoss() {
    G.flags.bossDone = true;
    G.bossOn = false;
    G.scene = 'play';
    Sound.stopVoice();
    afterBoss();
  }

  function afterBoss() {
    startDialog(World.S.afterKing, function () {
      enterRoom(8, World.rooms[8].spawn);
    });
  }

  /* ---------------- save codes ---------------- */
  function encodeSave() {
    var v = G.room % 10;
    v = v * 3 + (G.flags.kettle || 0);
    v = v * 3 + (G.flags.coat || 0);
    v = v * 2 + (G.flags.oliver ? 1 : 0);
    v = v * 2 + (G.flags.houseDone ? 1 : 0);
    v = v * 2 + (G.flags.bossDone ? 1 : 0);
    return ('0000' + v).slice(-4);
  }

  function applySave(code) {
    var v = parseInt(code, 10);
    if (isNaN(v) || v < 0) return false;
    var bd = v % 2; v = (v - bd) / 2;
    var hs = v % 2; v = (v - hs) / 2;
    var ol = v % 2; v = (v - ol) / 2;
    var co = v % 3; v = (v - co) / 3;
    var ke = v % 3; v = (v - ke) / 3;
    var rm = v;
    if (rm > 9) return false;

    Sound.stopVoice();
    G.flags = {};
    G.items = [];
    G.mercy = 0;
    G.struck = 0;

    G.flags.kettle = ke;
    G.flags.coat = co;
    G.flags.oliver = !!ol;
    G.flags.houseDone = !!hs;
    G.flags.bossDone = !!bd;

    if (ke === 1) { G.items.push('SPOON'); G.mercy++; }
    if (ke === 2) G.struck++;
    if (co === 1) { G.items.push('BUTTON'); G.mercy++; }
    if (co === 2) G.struck++;
    if (ol) G.items.push('HORSE');
    if (rm >= 3) { G.flags.bird = true; G.items.push('BIRD'); }
    if (rm >= 5) G.flags.nightDone = true;
    if (rm >= 6) G.flags.key = true;
    if (rm >= 8) { G.flags.candle = true; G.items.push('CANDLE'); }
    if (rm >= 9) G.flags.bossDone = true;

    for (var i = 0; i <= rm; i++) {
      G.flags['card_' + i] = true;
      G.flags['intro_' + i] = true;
    }

    G.scene = 'play';
    G.fade = 1;
    G.fadeDir = -1;
    G.particles = [];
    G.dialog = null;
    G.card = null;
    G.toast = { text: 'SAVE ' + code + ' LOADED', t: 2.6 };
    enterRoom(rm, World.rooms[rm].spawn);
    G.flags['card_' + rm] = true;
    G.card = null;
    G.pendingLines = null;
    return true;
  }

  /* ---------------- actions ---------------- */
  function toggleSound() {
    var on = Sound.toggle();
    G.musicOn = on;
    Sound.voiceOn = on;
    if (on) {
      Sound.setTheme(G.scene === 'title' ? 'title' : (room().theme || 'forest'));
    } else {
      Sound.stopVoice();
    }
  }

  function newGame() {
    clearHeld();
    Sound.stopVoice();
    G.mercy = 0;
    G.struck = 0;
    G.items = [];
    G.flags = {};
    G.dialog = null;
    G.dialogEnd = null;
    G.card = null;
    G.particles = [];
    G.toast = { text: '', t: 0 };
    G.pending = null;
    G.scene = 'play';
    G.endingIndex = 0;
    G.pauseIndex = 0;
    G.saveView = false;
    Boss.stop();
    G.bossOn = false;
    enterRoom(0, World.rooms[0].spawn);
  }

  function playerBox() {
    return { x: G.player.x + 2, y: G.player.y + 8, w: 24, h: 26 };
  }

  function nearNpc(n) {
    return overlap(playerBox(), { x: n.x - 34, y: n.y - 34, w: n.w + 68, h: n.h + 68 });
  }

  function visibleNpc(n) {
    return !n.visible || n.visible(G);
  }

  function nearestTalkNpc() {
    var list = (G.data && G.data.npcs) || [], best = null;
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (n.type !== 'talk' || !visibleNpc(n)) continue;
      if (nearNpc(n)) best = n;
    }
    return best;
  }

  function interact() {
    var n = nearestTalkNpc();
    if (!n) return;
    var lines = n.script ? n.script(G) : null;
    if (lines && lines.length) { startDialog(lines); Sound.confirm(); }
  }

  function checkTriggers() {
    var d = G.data || {}, i, list = d.npcs || [];
    for (i = 0; i < list.length; i++) {
      var n = list[i];
      if (n.type !== 'encounter' || !visibleNpc(n)) continue;
      if (overlap(playerBox(), { x: n.x - 26, y: n.y - 26, w: n.w + 52, h: n.h + 52 })) {
        if (G.flags['seen_' + n.id]) continue;
        G.flags['seen_' + n.id] = true;
        var lines = n.script ? n.script(G) : null;
        if (lines && lines.length) { startDialog(lines); Sound.chime(); }
        return;
      }
    }
    var zones = d.zones || [];
    for (i = 0; i < zones.length; i++) {
      var z = zones[i];
      var key = 'zone_' + G.room + '_' + i;
      if (z.once && G.flags[key]) continue;
      if (overlap(playerBox(), z)) {
        if (z.once) G.flags[key] = true;
        var more = z.script ? z.script(G) : null;
        if (more && more.length) startDialog(more);
        return;
      }
    }
  }

  function checkExit() {
    var list = (G.data && G.data.exits) || [], i;
    var body = playerBox();
    for (i = 0; i < list.length; i++) {
      var e = list[i];
      if (!overlap(body, e)) continue;
      if (e.need && !e.need(G)) {
        if (G.toast.t <= 0) { G.toast = { text: e.blocked || 'THE WAY IS SHUT.', t: 2.4 }; Sound.error(); }
        return;
      }
      startTransition(e.to, e.spawn);
      Sound.door();
      return;
    }
  }

  /* ---------------- update ---------------- */
  function updateParticles(dt) {
    for (var i = G.particles.length - 1; i >= 0; i--) {
      var p = G.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 46 * dt;
      p.life -= dt;
      if (p.life <= 0) G.particles.splice(i, 1);
    }
  }

  function updateCard(dt) {
    if (!G.card) return;
    G.card.t += dt;
    if (G.card.t >= G.card.dur) {
      G.card = null;
      var lines = G.pendingLines;
      var after = G.pendingAfter;
      G.pendingLines = null;
      G.pendingAfter = null;
      if (lines) startDialog(lines, after);
      else if (after) after();
    }
  }

  function updatePlay(dt) {
    if (G.fadeDir > 0) return;
    if (G.card) { updateCard(dt); return; }

    if (G.dialog) return;

    var mv = moveVector();
    var p = G.player;
    if (Math.hypot(mv.x, mv.y) > 0.01) {
      p.x += mv.x * 132 * dt;
      p.y += mv.y * 132 * dt;
      p.walk += dt * 9;
      p.dir = Math.abs(mv.x) > Math.abs(mv.y) + 0.001 ? (mv.x > 0 ? 'right' : 'left') : (mv.y > 0 ? 'down' : 'up');
    } else {
      p.walk = 0;
    }
    var b = room().bounds || {};
    p.x = Math.max(b.x1 || 24, Math.min(b.x2 || (UI.w - 46), p.x));
    p.y = Math.max(b.y1 || 56, Math.min(b.y2 || (UI.h - 44), p.y));

    checkExit();
    if (!G.dialog) checkTriggers();
  }

  function updateBoss(dt) {
    if (G.fadeDir > 0) return;
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 20);
    Boss.update(dt, G, moveVector());
  }

  function updateTyping(dt) {
    var d = G.dialog;
    if (!d) return;
    var L = d.lines[d.i];
    if (L && L.text && !d.choosing) {
      d.shown = Math.min(L.text.length, d.shown + 58 * dt);
      d.blip += dt;
      if (d.blip > 0.055 && d.shown < L.text.length) {
        d.blip = 0;
        if (L.who) Sound.blip();
      }
    }
  }

  function update(dt) {
    G.t += dt;
    updateParticles(dt);
    updateTyping(dt);
    if (G.toast.t > 0) G.toast.t -= dt;
    updateFade(dt);
    if (G.scene === 'play') updatePlay(dt);
    else if (G.scene === 'boss') updateBoss(dt);
  }

  /* ---------------- dispatch ---------------- */
  function press(a) {
    if (a === 'menu') {
      if (G.scene === 'play' && !G.dialog && !G.card) {
        Sound.stopVoice();
        G.scene = 'pause';
        G.pauseIndex = 0;
        G.saveView = false;
        Sound.select();
      } else if (G.scene === 'pause') {
        if (G.saveView) { G.saveView = false; }
        else { G.scene = 'play'; }
      } else if (G.scene === 'load') { G.scene = 'title'; }
      return;
    }
    if (G.scene === 'title') return titlePress(a);
    if (G.scene === 'load') return loadPress(a);
    if (G.scene === 'pause') return pausePress(a);
    if (G.scene === 'ending') return endingPress(a);
    if (G.scene === 'boss') return bossPress(a);
    if (G.scene === 'play') return playPress(a);
  }

  function dialogPress(a) {
    var d = G.dialog;
    if (!d) return false;
    if (d.choosing) {
      var n = d.options.length;
      if (a === 'left' || a === 'up') { d.sel = (d.sel + n - 1) % n; Sound.select(); }
      if (a === 'right' || a === 'down') { d.sel = (d.sel + 1) % n; Sound.select(); }
      if (a === 'act') { Sound.confirm(); chooseOption(d.sel); }
      return true;
    }
    if (a === 'act') {
      var L = d.lines[d.i];
      if (L && L.text && d.shown < L.text.length) {
        d.shown = L.text.length;
      } else {
        Sound.stopVoice();
        d.i++;
        stepDialog();
        Sound.page();
      }
    }
    return true;
  }

  function bossPress(a) {
    if (dialogPress(a)) return;
    if (G.card) { if (a === 'act') { G.card = null; } return; }
    Boss.press(a, G);
  }

  function playPress(a) {
    if (G.card) {
      if (a === 'act') {
        G.card = null;
        var lines = G.pendingLines;
        var after = G.pendingAfter;
        G.pendingLines = null;
        G.pendingAfter = null;
        if (lines) startDialog(lines, after);
        else if (after) after();
        Sound.select();
      }
      return;
    }
    if (dialogPress(a)) return;
    if (a === 'act') interact();
  }

  var KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'DEL', '0', 'OK'];

  function titlePress(a) {
    if (G.help) {
      if (a === 'act' || a === 'menu') { G.help = false; Sound.select(); }
      return;
    }
    if (a === 'up') { G.menuIndex = (G.menuIndex + 2) % 3; Sound.select(); }
    if (a === 'down') { G.menuIndex = (G.menuIndex + 1) % 3; Sound.select(); }
    if (a === 'act') {
      Sound.confirm();
      if (G.menuIndex === 0) newGame();
      else if (G.menuIndex === 1) openLoad();
      else G.help = true;
    }
  }

  function openLoad() {
    Sound.stopVoice();
    G.scene = 'load';
    G.loadDigits = ['', '', '', ''];
    G.loadIndex = 0;
    G.loadError = '';
  }

  function loadPress(a) {
    if (a.indexOf('digit:') === 0) { addDigit(a.slice(6)); return; }
    if (a === 'act') { submitLoad(); return; }
    if (a === 'menu') { G.scene = 'title'; Sound.select(); return; }
  }

  function addDigit(ch) {
    if (G.loadIndex > 3) return;
    G.loadDigits[G.loadIndex] = ch;
    G.loadIndex++;
    Sound.select();
  }

  function backspaceDigit() {
    if (G.loadIndex === 0) return;
    G.loadIndex--;
    G.loadDigits[G.loadIndex] = '';
    Sound.select();
  }

  function submitLoad() {
    var code = G.loadDigits.join('');
    if (code.length < 4) {
      G.loadError = 'ENTER ALL FOUR DIGITS.';
      Sound.error();
      return;
    }
    if (applySave(code)) {
      Sound.chime();
    } else {
      G.loadError = 'THAT CODE DOES NOT OPEN ANYTHING.';
      Sound.error();
    }
  }

  function pausePress(a) {
    if (G.saveView) {
      if (a === 'act' || a === 'menu') { G.saveView = false; Sound.select(); }
      return;
    }
    if (a === 'up') { G.pauseIndex = (G.pauseIndex + 2) % 3; Sound.select(); }
    if (a === 'down') { G.pauseIndex = (G.pauseIndex + 1) % 3; Sound.select(); }
    if (a === 'act') {
      Sound.confirm();
      if (G.pauseIndex === 0) G.scene = 'play';
      else if (G.pauseIndex === 1) { G.saveView = true; Sound.save(); }
      else { G.scene = 'title'; G.menuIndex = 0; G.help = false; Sound.setTheme('title'); Sound.stopVoice(); }
    }
  }

  function endingPress(a) {
    if (a === 'left' || a === 'right' || a === 'up' || a === 'down') {
      G.endingIndex = 1 - G.endingIndex;
      Sound.select();
      return;
    }
    if (a === 'act') {
      if (G.endingIndex === 0) newGame();
      else { G.scene = 'title'; G.menuIndex = 0; Sound.setTheme('title'); }
    }
  }

  function click(x, y) {
    if (G.scene === 'title') {
      if (G.help) {
        if (hit(x, y, UI.helpBack)) { G.help = false; Sound.select(); }
        return;
      }
      for (var i = 0; i < UI.titleBtn.length; i++) {
        if (hit(x, y, UI.titleBtn[i])) { G.menuIndex = i; titlePress('act'); return; }
      }
      return;
    }
    if (G.scene === 'load') {
      for (var k = 0; k < KEYS.length; k++) {
        if (hit(x, y, UI.key(k))) {
          var v = KEYS[k];
          if (v === 'DEL') backspaceDigit();
          else if (v === 'OK') submitLoad();
          else addDigit(v);
          return;
        }
      }
      if (hit(x, y, UI.load.back)) { G.scene = 'title'; Sound.select(); }
      return;
    }
    if (G.scene === 'pause') {
      if (G.saveView) {
        if (hit(x, y, UI.saveBack)) { G.saveView = false; Sound.select(); }
        return;
      }
      for (var j = 0; j < UI.pauseBtn.length; j++) {
        if (hit(x, y, UI.pauseBtn[j])) { G.pauseIndex = j; pausePress('act'); return; }
      }
      return;
    }
    if (G.scene === 'ending') {
      for (var m = 0; m < UI.endBtn.length; m++) {
        if (hit(x, y, UI.endBtn[m])) { G.endingIndex = m; endingPress('act'); return; }
      }
      return;
    }
    if (G.scene === 'boss') {
      if (dialogPress('act')) return;
      Boss.press('act', G);
      return;
    }
    if (G.scene === 'play') {
      if (G.card) { press('act'); return; }
      var d = G.dialog;
      if (d) {
        if (d.choosing) {
          for (var c = 0; c < d.rects.length; c++) {
            if (hit(x, y, d.rects[c])) { d.sel = d.rects[c].i; Sound.confirm(); chooseOption(d.rects[c].i); return; }
          }
          return;
        }
        press('act');
        return;
      }
      interact();
    }
  }

  /* ---------------- rendering ---------------- */
  function drawNpc(n) {
    var a = n.art;
    if (a === 'moth') Art.moth(ctx, n.x, n.y, G.t);
    else if (a === 'coat') Art.coat(ctx, n.x, n.y, G.t);
    else if (a === 'kettle') Art.kettle(ctx, n.x, n.y, G.t);
    else if (a === 'warden') Art.warden(ctx, n.x, n.y, G.t);
    else if (a === 'hollow') Art.hollow(ctx, n.x, n.y, G.t);
    else if (a === 'horse') Art.horse(ctx, n.x, n.y, G.t);
    else if (a === 'bird') Art.bird(ctx, n.x, n.y, G.t);
    else if (a === 'teacup') Art.teacup(ctx, n.x, n.y, G.t);
    else if (a === 'balloon') Art.balloon(ctx, n.x, n.y, G.t);
    else if (a === 'june' && Art.june) Art.june(ctx, n.x, n.y, G.t);
  }

  function drawWorld() {
    var r = room();
    Art[r.draw](ctx, G.t);
    var list = (G.data && G.data.npcs) || [], draws = [], i;
    for (i = 0; i < list.length; i++) {
      if (!visibleNpc(list[i])) continue;
      draws.push({ y: list[i].y + list[i].h, npc: list[i] });
    }
    draws.push({ y: G.player.y + 36, player: true });
    draws.sort(function (a, b) { return a.y - b.y; });
    for (i = 0; i < draws.length; i++) {
      if (draws[i].player) {
        var p = G.player;
        Art.wren(ctx, p.x, p.y, p.dir, Math.floor(p.walk) % 2, p.walk > 0);
      } else {
        drawNpc(draws[i].npc);
      }
    }
    for (i = 0; i < G.particles.length; i++) {
      var q = G.particles[i];
      if (q.life < 0.2 && Math.floor(q.life * 40) % 2 === 0) continue;
      Art.px(ctx, q.x, q.y, q.s, q.s, q.c);
    }
    var talk = nearestTalkNpc();
    if (talk && !G.dialog && !G.card) drawPrompt(talk.x + talk.w / 2, talk.y - 26);
  }

  function drawPrompt(cx, y) {
    var label = 'TALK';
    var w = Font.width(label, 2) + 20;
    y = Math.max(6, y + Math.round(Math.sin(G.t * 5) * 2));
    var x = Math.round(Math.min(UI.w - w - 6, Math.max(6, cx - w / 2)));
    Art.panel(ctx, x, y, w, 26, '#151221', '#ffd166');
    Font.draw(ctx, label, x + 10, y + 6, { color: '#ffd166', scale: 2 });
  }

  function drawHUD() {
    if (!G.items.length) return;
    var seen = {}, list = [], i;
    for (i = 0; i < G.items.length; i++) {
      if (!seen[G.items[i]]) { seen[G.items[i]] = true; list.push(G.items[i]); }
    }
    var w = 18 + list.length * 26;
    Art.panel(ctx, 8, 8, Math.min(w, UI.portrait ? 210 : 240), 34, 'rgba(15,12,22,0.72)', 'rgba(122,110,150,0.9)');
    for (i = 0; i < list.length && i < 8; i++) {
      var icon = Art.icons[list[i]];
      if (icon) icon(ctx, 16 + i * 26, 16);
    }
  }

  function drawToast() {
    var lines = Font.wrap(G.toast.text, UI.wrap);
    var w = 0, i;
    for (i = 0; i < lines.length; i++) w = Math.max(w, Font.width(lines[i], 2));
    w = Math.min(UI.w - 16, w + 28);
    var h = 18 + lines.length * 20;
    var x = UI.w / 2 - w / 2, y = 54;
    Art.panel(ctx, x, y, w, h, 'rgba(21,18,33,0.94)', 'rgba(141,133,152,0.9)');
    for (i = 0; i < lines.length; i++) {
      Font.draw(ctx, lines[i], UI.w / 2, y + 10 + i * 20, { color: '#d8cfc0', align: 'center', scale: 2 });
    }
  }

  function drawDialog() {
    var d = G.dialog, B = UI.box;
    var L = d.lines[d.i];
    Art.panel(ctx, B.x, B.y, B.w, B.h, 'rgba(12,10,20,0.94)', '#f2e8d5');

    var who = '', text = '';
    if (L && L.text) {
      who = L.who || '';
      text = L.text.slice(0, Math.floor(d.shown));
    }
    if (who) {
      var nw = Font.width(who, 2) + 26;
      Art.panel(ctx, B.x + 18, B.y - 30, nw, 28, '#f2e8d5', '#151221');
      Font.draw(ctx, who, B.x + 31, B.y - 23, { color: '#151221', scale: 2 });
    }

    if (d.choosing) {
      if (d.prompt) {
        var pl = Font.wrap(d.prompt, UI.wrap);
        var maxP = UI.portrait ? 2 : 1;
        for (var k = 0; k < pl.length && k < maxP; k++) {
          Font.draw(ctx, pl[k], B.x + UI.pad, B.y + (UI.portrait ? 40 : 34) + k * 20, { color: '#b9b1c4', scale: 2 });
        }
      }
      var n = d.options.length;
      var ow = UI.portrait ? 148 : 220;
      var gap = UI.portrait ? 12 : 24;
      var total = n * ow + (n - 1) * gap;
      var ox = B.x + (B.w - total) / 2;
      var oy = B.y + (UI.portrait ? 96 : 52);
      var oh = UI.portrait ? 46 : 44;
      d.rects = [];
      for (var i = 0; i < n; i++) {
        var sel = i === d.sel;
        Art.panel(ctx, ox, oy, ow, oh, sel ? '#3a3350' : '#1d1a2b', sel ? '#ffd166' : '#7c7490');
        Font.draw(ctx, d.options[i].label, ox + ow / 2 + (sel ? (UI.portrait ? 12 : 10) : 0), oy + (UI.portrait ? 12 : 11), {
          color: sel ? '#fff6e0' : '#b9b1c4', align: 'center', scale: 2
        });
        if (sel) Font.draw(ctx, '\u2665', ox + (UI.portrait ? 8 : 16), oy + (UI.portrait ? 12 : 11), { color: '#ff6b8a', scale: 2 });
        d.rects.push({ x: ox, y: oy, w: ow, h: oh, i: i });
        ox += ow + gap;
      }
      return;
    }

    var lines = Font.wrap(text, UI.wrap);
    for (var j = 0; j < lines.length && j < UI.maxLines; j++) {
      Font.draw(ctx, lines[j], B.x + UI.pad, B.y + 18 + j * UI.lineH, {
        color: who ? '#f7eedd' : '#c9c0b0', scale: 2
      });
    }
    if (L && L.text && Math.floor(d.shown) >= L.text.length && Math.floor(G.t * 2) % 2 === 0) {
      Font.draw(ctx, '>', B.x + B.w - (UI.portrait ? 24 : 30), B.y + B.h - (UI.portrait ? 26 : 24), { color: '#ffd166', scale: 2 });
    }
  }

  function drawCard() {
    var c = G.card, K = UI.card;
    ctx.fillStyle = 'rgba(6,5,10,0.94)';
    ctx.fillRect(0, 0, UI.w, UI.h);
    Font.draw(ctx, 'CHAPTER', UI.w / 2, K.label, { color: '#8d8598', align: 'center', scale: 2 });
    Font.draw(ctx, c.num, UI.w / 2, K.num, { color: '#ffd166', align: 'center', scale: K.numScale });
    Art.px(ctx, UI.w / 2 - 110, K.line, 220, 2, 'rgba(255,209,102,0.6)');
    var lines = Font.wrap(c.title, K.wrap);
    for (var i = 0; i < lines.length && i < 3; i++) {
      Font.draw(ctx, lines[i], UI.w / 2, K.title + i * 30, { color: '#f2e8d5', align: 'center', scale: 3 });
    }
    if (Math.floor(G.t * 2) % 2 === 0) {
      Font.draw(ctx, 'TAP TO CONTINUE', UI.w / 2, K.hint, { color: '#6f6880', align: 'center', scale: 2 });
    }
  }

  function drawTouchUI() {
    if (G.dialog || G.card) return;
    if (G.scene !== 'play' && G.scene !== 'boss') return;
    Art.joystick(ctx, UI.stick.cx, UI.stick.cy, UI.stick.r, stick.kx, stick.ky, stick.active);
    if (G.scene === 'play') {
      Art.actButton(ctx, UI.act.x, UI.act.y, UI.act.w, UI.act.h, false, 'ACT', !!nearestTalkNpc());
    }
  }

  function drawTopIcons() {
    Art.panel(ctx, UI.sound.x, UI.sound.y, UI.sound.w, UI.sound.h, 'rgba(15,12,22,0.5)', 'rgba(242,232,213,0.4)');
    Art.iconSound(ctx, UI.sound.x + 6, UI.sound.y + 7, G.musicOn);
    Art.panel(ctx, UI.full.x, UI.full.y, UI.full.w, UI.full.h, 'rgba(15,12,22,0.5)', 'rgba(242,232,213,0.4)');
    Art.iconExpand(ctx, UI.full.x + 6, UI.full.y + 7, isFullscreen());
  }

  function drawTitle() {
    Art.titleBg(ctx, G.t);
    var T = UI.title;
    Font.draw(ctx, 'THE', UI.w / 2, T.the, { color: '#b9b1c4', align: 'center', scale: 3, shadow: '#0b0910' });
    Font.draw(ctx, 'UNDERSTORY', UI.w / 2, T.name, { color: '#ffd166', align: 'center', scale: 5, shadow: '#6b3a1f' });
    var sub = Font.wrap('A FAIRY TALE ABOUT THE THINGS WE LEAVE BEHIND', T.subWrap);
    for (var s = 0; s < sub.length; s++) {
      Font.draw(ctx, sub[s], UI.w / 2, T.sub + s * 20, { color: '#8d8598', align: 'center', scale: 2 });
    }
    ctx.save();
    ctx.translate(T.wrenX, T.wrenY);
    ctx.scale(2, 2);
    Art.wren(ctx, 0, 0, 'down', 0, false);
    ctx.restore();
    Art.moth(ctx, T.mothX, T.mothY, G.t);

    for (var i = 0; i < UI.titleBtn.length; i++) {
      var b = UI.titleBtn[i], sel = i === G.menuIndex;
      Art.panel(ctx, b.x, b.y, b.w, b.h, sel ? '#3a3350' : '#1b1828', sel ? '#ffd166' : '#7c7490');
      Font.draw(ctx, b.label, b.x + b.w / 2 + (sel ? 10 : 0), b.y + (UI.portrait ? 14 : 11), {
        color: sel ? '#fff6e0' : '#b9b1c4', align: 'center', scale: 2
      });
      if (sel) Font.draw(ctx, '\u2665', b.x + 18, b.y + (UI.portrait ? 14 : 11), { color: '#ff6b8a', scale: 2 });
    }
    Font.draw(ctx, 'JOYSTICK TO WALK   ACT TO SPEAK', UI.w / 2, T.hint, { color: '#5d566e', align: 'center', scale: 1 });
    if (UI.portrait) {
      Font.draw(ctx, 'VOICES READ EVERY LINE ALOUD', UI.w / 2, T.hint2, { color: '#5d566e', align: 'center', scale: 1 });
    }
    if (G.help) drawHelp();
  }

  function drawHelp() {
    var p = UI.portrait;
    ctx.fillStyle = 'rgba(6,5,10,0.92)';
    ctx.fillRect(0, 0, UI.w, UI.h);
    if (p) {
      Art.panel(ctx, 14, 40, 332, 524, '#12101a', '#f2e8d5');
      Font.draw(ctx, 'HOW TO PLAY', UI.w / 2, 58, { color: '#ffd166', align: 'center', scale: 3 });
    } else {
      Art.panel(ctx, 48, 34, 544, 316, '#12101a', '#f2e8d5');
      Font.draw(ctx, 'HOW TO PLAY', UI.w / 2, 54, { color: '#ffd166', align: 'center', scale: 3 });
    }
    var paras = [
      'WALK WITH THE JOYSTICK, OR THE ARROW KEYS AND WASD.',
      'TALK AND CHOOSE WITH ACT, OR JUST TAP THE SCREEN.',
      'ESC OPENS THE MENU. THE SQUARE TOP RIGHT IS FULLSCREEN.',
      'WHEN SOMETHING TRIES TO HURT YOU, YOU MAY STRIKE IT. OR YOU MAY ASK IT. ALMOST NOBODY ASKS.',
      'IN THE HOLLOW KING\'S FIGHT, DODGE AND GATHER THE SILVER THREAD TO BREAK EACH MOVEMENT.',
      'VOICES READ THE STORY ALOUD. THE SPEAKER MUTES THEM.',
      'PAUSE > SAVE CODE GIVES FOUR DIGITS. TYPE THEM INTO LOAD.'
    ];
    var y = p ? 104 : 100, i, j, wrapped;
    for (i = 0; i < paras.length; i++) {
      wrapped = Font.wrap(paras[i], UI.wrap);
      for (j = 0; j < wrapped.length; j++) {
        Font.draw(ctx, wrapped[j], p ? 34 : 76, y, { color: i === 3 || i === 4 ? '#ffd166' : '#f7eedd', scale: 2 });
        y += 20;
      }
      y += 6;
    }
    Art.panel(ctx, UI.helpBack.x, UI.helpBack.y, UI.helpBack.w, UI.helpBack.h, '#3a3350', '#ffd166');
    Font.draw(ctx, UI.helpBack.label, UI.helpBack.x + UI.helpBack.w / 2, UI.helpBack.y + (p ? 12 : 10), {
      color: '#fff6e0', align: 'center', scale: 2
    });
  }

  function drawPause() {
    var p = UI.portrait;
    ctx.fillStyle = 'rgba(6,5,10,0.78)';
    ctx.fillRect(0, 0, UI.w, UI.h);
    Art.panel(ctx, p ? 24 : 170, p ? 200 : 70, p ? 312 : 300, p ? 300 : 226, '#12101a', '#f2e8d5');
    Font.draw(ctx, 'PAUSED', UI.w / 2, p ? 216 : 88, { color: '#ffd166', align: 'center', scale: 3 });
    for (var i = 0; i < UI.pauseBtn.length; i++) {
      var b = UI.pauseBtn[i], sel = i === G.pauseIndex;
      Art.panel(ctx, b.x, b.y, b.w, b.h, sel ? '#3a3350' : '#1b1828', sel ? '#ffd166' : '#7c7490');
      Font.draw(ctx, b.label, b.x + b.w / 2 + (sel ? 12 : 0), b.y + (p ? 14 : 11), {
        color: sel ? '#fff6e0' : '#b9b1c4', align: 'center', scale: 2
      });
      if (sel) Font.draw(ctx, '\u2665', b.x + 18, b.y + (p ? 14 : 11), { color: '#ff6b8a', scale: 2 });
    }
    Font.draw(ctx, 'VOICES: ' + (Sound.voiceOn ? 'ON' : 'OFF') + '   MUSIC: ' + (G.musicOn ? 'ON' : 'OFF'),
      UI.w / 2, p ? 444 : 272, { color: '#8d8598', align: 'center', scale: 1 });
    Font.draw(ctx, 'TAP THE SPEAKER TO MUTE BOTH', UI.w / 2, p ? 462 : 288, { color: '#5d566e', align: 'center', scale: 1 });
    if (G.saveView) drawSaveView();
  }

  function drawSaveView() {
    var p = UI.portrait;
    ctx.fillStyle = 'rgba(4,3,8,0.92)';
    ctx.fillRect(0, 0, UI.w, UI.h);
    Art.panel(ctx, p ? 16 : 130, p ? 150 : 70, p ? 328 : 380, p ? 340 : 250, '#12101a', '#ffd166');
    Font.draw(ctx, 'YOUR SAVE CODE', UI.w / 2, p ? 172 : 92, { color: '#8d8598', align: 'center', scale: 2 });
    Font.draw(ctx, encodeSave(), UI.w / 2, p ? 202 : 124, {
      color: '#ffd166', align: 'center', scale: p ? 7 : 8, shadow: '#4a2a12'
    });
    var lines = Font.wrap('WRITE THIS DOWN. ENTER IT UNDER LOAD TO COME BACK HERE.', p ? 22 : 40);
    for (var i = 0; i < lines.length; i++) {
      Font.draw(ctx, lines[i], UI.w / 2, (p ? 286 : 214) + i * (p ? 20 : 18), {
        color: '#c9c0b0', align: 'center', scale: p ? 2 : 1
      });
    }
    Art.panel(ctx, UI.saveBack.x, UI.saveBack.y, UI.saveBack.w, UI.saveBack.h, '#3a3350', '#ffd166');
    Font.draw(ctx, UI.saveBack.label, UI.saveBack.x + UI.saveBack.w / 2, UI.saveBack.y + (p ? 12 : 10), {
      color: '#fff6e0', align: 'center', scale: 2
    });
  }

  function drawLoad() {
    var p = UI.portrait, L = UI.load;
    ctx.fillStyle = '#0b0910';
    ctx.fillRect(0, 0, UI.w, UI.h);
    Art.titleBg(ctx, G.t);
    ctx.fillStyle = 'rgba(6,5,10,0.86)';
    ctx.fillRect(0, 0, UI.w, UI.h);

    Font.draw(ctx, 'LOAD A SAVE', UI.w / 2, L.title, { color: '#ffd166', align: 'center', scale: p ? 3 : 4 });
    var sub = Font.wrap('FOUR DIGITS, FROM PAUSE > SAVE CODE', p ? 26 : 48);
    for (var s = 0; s < sub.length; s++) {
      Font.draw(ctx, sub[s], UI.w / 2, L.sub + s * 20, { color: '#8d8598', align: 'center', scale: 2 });
    }

    var dx0 = p ? 34 : 176;
    for (var i = 0; i < 4; i++) {
      var x = dx0 + i * 76;
      var active = i === G.loadIndex;
      Art.panel(ctx, x, L.digitsY, 64, 56, active ? '#2a2438' : '#151221', active ? '#ffd166' : '#5a5468');
      Font.draw(ctx, G.loadDigits[i] || '-', x + 32, L.digitsY + 16, {
        color: G.loadDigits[i] ? '#fff6e0' : '#4a4458', align: 'center', scale: 4
      });
    }

    for (var k = 0; k < KEYS.length; k++) {
      var r = UI.key(k);
      var label = KEYS[k];
      var wide = label.length > 1;
      Art.panel(ctx, r.x, r.y, r.w, r.h, '#1b1828', '#7c7490');
      Font.draw(ctx, label, r.x + r.w / 2, r.y + (p ? 16 : 14), {
        color: '#d8cfc0', align: 'center', scale: wide ? 2 : (p ? 3 : 2)
      });
    }

    if (G.loadError) {
      Font.draw(ctx, G.loadError, UI.w / 2, L.errY, { color: '#ff6b8a', align: 'center', scale: 1 });
    }
    Art.panel(ctx, L.back.x, L.back.y, L.back.w, L.back.h, '#1b1828', '#7c7490');
    Font.draw(ctx, 'BACK', L.back.x + L.back.w / 2, L.back.y + (p ? 14 : 10), {
      color: '#b9b1c4', align: 'center', scale: 2
    });
  }

  function drawEnding() {
    var p = UI.portrait;
    Art.roomGarden(ctx, G.t);
    ctx.fillStyle = 'rgba(6,5,10,0.82)';
    ctx.fillRect(0, 0, UI.w, UI.h);
    Art.panel(ctx, p ? 14 : 70, p ? 70 : 40, p ? 332 : 500, p ? 440 : 300, '#12101a', '#f2e8d5');
    Font.draw(ctx, 'THE END', UI.w / 2, p ? 88 : 62, { color: '#ffd166', align: 'center', scale: 5, shadow: '#4a2a12' });
    var kind = G.struck === 0 ? 'THE KIND ENDING' : 'THE QUIET ENDING';
    Font.draw(ctx, kind, UI.w / 2, p ? 156 : 118, { color: '#b9b1c4', align: 'center', scale: 2 });
    Font.draw(ctx, 'YOU ASKED ' + G.mercy + (G.mercy === 1 ? ' TIME.' : ' TIMES.'), UI.w / 2, p ? 190 : 152, {
      color: '#f7eedd', align: 'center', scale: 2
    });
    Font.draw(ctx, 'YOU STRUCK ' + G.struck + (G.struck === 1 ? ' TIME.' : ' TIMES.'), UI.w / 2, p ? 214 : 178, {
      color: '#f7eedd', align: 'center', scale: 2
    });
    if (G.struck === 0) {
      var l1 = Font.wrap('NOTHING DOWN THERE IS DUST BECAUSE OF YOU.', UI.wrap);
      for (var q = 0; q < l1.length; q++) {
        Font.draw(ctx, l1[q], UI.w / 2, (p ? 248 : 210) + q * 20, { color: '#ffd166', align: 'center', scale: 2 });
      }
    }
    Font.draw(ctx, 'SAVE CODE: ' + encodeSave(), UI.w / 2, p ? 318 : 248, { color: '#6f6880', align: 'center', scale: 2 });
    var note = Font.wrap('KEEP THIS CODE TO COME BACK TO THE GARDEN.', p ? 24 : 44);
    for (var n = 0; n < note.length; n++) {
      Font.draw(ctx, note[n], UI.w / 2, (p ? 344 : 268) + n * 18, { color: '#4a4458', align: 'center', scale: p ? 2 : 1 });
    }

    for (var i = 0; i < UI.endBtn.length; i++) {
      var b = UI.endBtn[i], sel = i === G.endingIndex;
      Art.panel(ctx, b.x, b.y, b.w, b.h, sel ? '#3a3350' : '#1b1828', sel ? '#ffd166' : '#7c7490');
      Font.draw(ctx, b.label, b.x + b.w / 2, b.y + (p ? 14 : 11), {
        color: sel ? '#fff6e0' : '#b9b1c4', align: 'center', scale: 2
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, UI.w, UI.h);
    var shakeX = 0, shakeY = 0;
    if (G.shake > 0 && G.scene === 'boss') {
      shakeX = (Math.random() - 0.5) * G.shake;
      shakeY = (Math.random() - 0.5) * G.shake;
    }
    ctx.save();
    ctx.translate(shakeX, shakeY);

    if (G.scene === 'title') {
      drawTitle();
    } else if (G.scene === 'load') {
      drawLoad();
    } else if (G.scene === 'ending') {
      drawEnding();
    } else if (G.scene === 'boss') {
      Art.roomChamber(ctx, G.t);
      Boss.draw(ctx, G, UI);
      drawTouchUI();
      if (G.dialog) drawDialog();
      if (G.card) drawCard();
      if (G.toast.t > 0) drawToast();
    } else if (G.scene === 'play' || G.scene === 'pause') {
      drawWorld();
      drawHUD();
      drawTouchUI();
      if (G.dialog) drawDialog();
      if (G.toast.t > 0) drawToast();
      if (G.card) drawCard();
      if (G.scene === 'pause') drawPause();
    }
    ctx.restore();
    drawTopIcons();
    if (G.fade > 0.002) {
      ctx.fillStyle = 'rgba(0,0,0,' + G.fade.toFixed(3) + ')';
      ctx.fillRect(0, 0, UI.w, UI.h);
    }
  }

  /* ---------------- loop ---------------- */
  var last = (win.performance && win.performance.now) ? win.performance.now() : Date.now();
  function frame(now) {
    var dt = (now - last) / 1000;
    last = now;
    if (dt > 0.05) dt = 0.05;
    update(dt);
    render();
    win.requestAnimationFrame(frame);
  }
  win.requestAnimationFrame(frame);

  win.UNDERSTORY = G;
  win.UNDERSTORY_UI = UI;
})();
