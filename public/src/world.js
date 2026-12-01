/* THE UNDERSTORY - the world.
   Every room is drawn against Art.view (a phone, 360x640, or a laptop, 640x360),
   so the same forest, house and throne room work in both shapes. */
(function (global) {
  'use strict';

  var A = global.Art;
  var VIEW = A.view = { w: 360, h: 640 };

  function W() { return VIEW.w; }
  function H() { return VIEW.h; }
  function px(c, x, y, w, h, col) { A.px(c, x, y, w, h, col); }
  function disc(c, cx, cy, r, col) { A.disc(c, cx, cy, r, col); }

  function lcg(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function seedForView() {
    var w = W(), h = H(), r = lcg(w * 7919 + h), i, sh;
    A.decor.leaves.length = 0;
    A.decor.grass.length = 0;
    A.decor.motes.length = 0;
    A.decor.petals.length = 0;
    var n = Math.round(w * h / 340);
    for (i = 0; i < n; i++) {
      sh = r();
      A.decor.leaves.push({
        x: (r() * w) | 0, y: (r() * h) | 0,
        w: r() < 0.4 ? 3 : 2, h: r() < 0.6 ? 2 : 3,
        c: sh < 0.4 ? '#3a2d25' : (sh < 0.75 ? '#4a3a2e' : '#2e241e')
      });
    }
    for (i = 0; i < Math.round(n * 0.6); i++) {
      A.decor.grass.push({
        x: (r() * w) | 0, y: (r() * h) | 0, w: 2,
        h: r() < 0.5 ? 4 : 6, c: r() < 0.5 ? '#6b9a55' : '#527f42'
      });
    }
    for (i = 0; i < 34; i++) {
      A.decor.motes.push({ x: (r() * w) | 0, y: (r() * h) | 0, ph: r() * 6.28, sp: 0.4 + r() });
    }
    for (i = 0; i < 26; i++) {
      A.decor.petals.push({ x: 8 + ((r() * (w - 16)) | 0), y: (r() * h) | 0, c: r() < 0.5 ? '#f2e2a0' : '#e8a7bc' });
    }
    A.decor.candles = [];
    var cols = w > 400 ? 6 : 4, rows = w > 400 ? 3 : 5;
    for (var cx = 0; cx < cols; cx++) {
      for (var cy = 0; cy < rows; cy++) {
        if ((cx + cy) % 2) continue;
        A.decor.candles.push({
          x: Math.round(w * (0.06 + 0.88 * cx / (cols - 1))),
          y: Math.round(h * (0.12 + 0.76 * cy / (rows - 1))),
          ph: (cx * 1.3 + cy * 0.7)
        });
      }
    }
  }

  A.setView = function (w, h) {
    VIEW.w = w;
    VIEW.h = h;
    seedForView();
  };
  A.init = seedForView;
  A.seed = seedForView;

  function leaves(c) {
    for (var i = 0; i < A.decor.leaves.length; i++) {
      var l = A.decor.leaves[i];
      px(c, l.x, l.y, l.w, l.h, l.c);
    }
  }

  function grass(c) {
    for (var i = 0; i < A.decor.grass.length; i++) {
      var g = A.decor.grass[i];
      px(c, g.x, g.y, g.w, g.h, g.c);
    }
  }

  /* ---------------- prologue: the bottom of the well ---------------- */
  A.roomFall = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#241d22');
    var top = h * 0.34;
    for (i = 0; i < 30; i++) {
      var ww = w * 0.33 * (1 - i / 30);
      c.globalAlpha = 0.02 + 0.012 * i;
      px(c, w / 2 - ww / 2, i * (top / 30), ww, top / 30 + 1, '#ffe9a8');
    }
    c.globalAlpha = 1;
    disc(c, w / 2, h * 0.07, w * 0.13, '#3a2f2a');
    disc(c, w / 2, h * 0.07, w * 0.10, '#100d12');
    leaves(c);
    for (i = 0; i < 4; i++) {
      var rx = [0.06, 0.17, 0.83, 0.94][i] * w;
      for (var k = 0; k < 20; k++) px(c, rx + Math.round(Math.sin(k * 0.6) * 5), h * 0.12 + k * (h * 0.022), 5, h * 0.022, k < 10 ? '#3a2c23' : '#4a382c');
    }
    px(c, w * 0.31, h * 0.60, w * 0.38, 8, '#3d3026');
    px(c, w * 0.34, h * 0.587, w * 0.31, 8, '#4a3a2e');
    px(c, w * 0.40, h * 0.579, w * 0.20, 5, '#5a4634');
  };

  /* ---------------- I: the upside-down forest ---------------- */
  A.roomForest = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#1a231e');
    var trees = w > 400 ? [0.06, 0.22, 0.40, 0.62, 0.80, 0.94] : [0.08, 0.34, 0.66, 0.92];
    for (i = 0; i < trees.length; i++) {
      var x = trees[i] * w - 19;
      var th = h * 0.30;
      px(c, x, 0, 38, th, '#3a2f2a');
      px(c, x, 0, 6, th, '#4a3c34');
      px(c, x + 32, 0, 6, th, '#2e2622');
      px(c, x - 16, 0, 16, 10, '#4a3c34');
      px(c, x + 38, 0, 16, 10, '#4a3c34');
      px(c, x + 6, 0, 10, 22, '#4a3c34');
      px(c, x + 22, 0, 10, 22, '#4a3c34');
      px(c, x + 10, th * 0.55, 18, 24, '#ffcf5c');
      px(c, x + 10, th * 0.55, 18, 3, '#7a5a2a');
      px(c, x + 18, th * 0.55, 3, 24, '#7a5a2a');
      A.glow(c, x + 19, th * 0.55 + 12, 26, '#ffcf5c', 0.05);
    }
    var px0 = w / 2 - w * 0.13, pw = w * 0.26;
    for (var y = h * 0.30; y < h * 0.78; y += 20) {
      px(c, px0, y, pw, 18, '#2c3730');
      px(c, px0, y, pw, 2, '#37453c');
      px(c, px0 + pw * 0.15, y + 8, 10, 2, '#39473e');
      px(c, px0 + pw * 0.7, y + 12, 12, 2, '#39473e');
    }
    px(c, 0, h * 0.78, w, h * 0.12, '#0d1412');
    for (i = 0; i < 30; i++) px(c, (i * 47) % w, h * 0.79 + ((i * 19) % (h * 0.09)), 12, 2, 'rgba(120,160,150,0.14)');
    var bx = w / 2 - w * 0.19, bw = w * 0.38;
    px(c, bx, h * 0.762, bw, 14, '#5c4630');
    for (i = 0; i < 7; i++) px(c, bx + 4 + i * (bw / 7), h * 0.762, 4, 14, '#463526');
    px(c, bx, h * 0.784, bw, h * 0.07, '#6b5338');
    for (i = 0; i < 7; i++) px(c, bx + 4 + i * (bw / 7), h * 0.784, 4, h * 0.07, '#543f2b');
    px(c, bx, h * 0.85, bw, 7, '#3d2f22');
    for (i = 0; i < A.decor.candles.length; i++) {
      var cd = A.decor.candles[i];
      if (cd.y > h * 0.75 && cd.x > bx - 10 && cd.x < bx + bw + 10) continue;
      A.candle(c, cd.x, cd.y, t + cd.ph);
    }
  };

  /* ---------------- II: the clearing of coats ---------------- */
  A.roomClearing = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#202a22');
    grass(c);
    var rx = w / 2 - w * 0.24, rw = w * 0.48;
    px(c, rx, h * 0.06, 10, h * 0.30, '#4a3c34');
    px(c, rx + rw - 10, h * 0.06, 10, h * 0.30, '#4a3c34');
    px(c, rx, h * 0.05, rw, 10, '#5a4a3e');
    var coats = ['#7a5568', '#4a5a6a', '#6a5a3a', '#5a3a3a', '#3a4a3a'];
    var cw = rw / 5 - 8;
    for (i = 0; i < 5; i++) {
      px(c, rx + 12 + i * (cw + 8), h * 0.075, cw, h * 0.105, coats[i]);
      px(c, rx + 12 + i * (cw + 8), h * 0.075, cw, 4, 'rgba(255,255,255,0.12)');
      px(c, rx + 12 + i * (cw + 8) + cw / 2 - 3, h * 0.068, 6, 6, '#8d8598');
    }
    px(c, 0, h * 0.50, w, 2, '#2b362c');
    for (i = 0; i < 18; i++) px(c, (w * 0.06) + i * (w * 0.05), h * 0.485 + ((i * 7) % 10), 8, 2, '#2b362c');
    for (i = 0; i < A.decor.motes.length; i += 3) {
      var m = A.decor.motes[i];
      c.globalAlpha = 0.12 + 0.1 * Math.sin(t * m.sp + m.ph);
      px(c, m.x, (m.y - (t * 10 * m.sp) % h + h) % h, 2, 2, '#e8dcff');
    }
    c.globalAlpha = 1;
  };

  /* ---------------- III: the village of little things ---------------- */
  A.roomVillage = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#2a2620');
    px(c, 0, h * 0.62, w, h * 0.38, '#332d26');
    for (i = 0; i < 40; i++) px(c, (i * 41) % w, h * 0.635 + ((i * 27) % (h * 0.34)), 16, 3, '#3a332b');

    function house(hx, hy, hw, hh, wall, roof) {
      px(c, hx, hy, hw, hh, wall);
      px(c, hx - 8, hy - 16, hw + 16, 16, roof);
      px(c, hx - 2, hy - 22, hw + 4, 6, roof);
      px(c, hx + 10, hy + hh - 34, 20, 34, '#4a3524');
      px(c, hx + ww(hw), hy + hh - 22, 3, 3, '#e0cfa8');
      px(c, hx + hw - 34, hy + 14, 18, 18, '#7fa8c4');
      px(c, hx + hw - 31, hy + 17, 12, 12, '#a8cbe0');
    }
    function ww(x) { return x * 0.4; }
    house(w * 0.01, h * 0.20, w * 0.40, h * 0.22, '#c9b393', '#8a4f3f');
    house(w * 0.52, h * 0.17, w * 0.45, h * 0.25, '#bdae94', '#6d4a5a');
    house(w * 0.08, h * 0.52, w * 0.33, h * 0.15, '#c9b393', '#7a5a3f');

    var lx = w * 0.80;
    px(c, lx, h * 0.42, 8, h * 0.26, '#6b6b78');
    px(c, lx - 22, h * 0.405, 44, 10, '#8b8594');
    A.glow(c, lx + 4, h * 0.42, 30, '#ffd166', 0.05);
    px(c, lx - 10, h * 0.414, 24, 8, '#ffcf5c');
    px(c, w * 0.38, h * 0.62, w * 0.24, h * 0.38, '#3a332b');
    for (i = 0; i < 8; i++) px(c, w * 0.40, h * 0.65 + i * h * 0.043, w * 0.20, 4, '#453d33');
  };

  /* ---------------- IV: the warden's kitchen ---------------- */
  A.roomHouse = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#3a2c24');
    px(c, 0, h * 0.47, w, h * 0.53, '#4a382c');
    for (i = 0; i < 14; i++) px(c, 0, h * 0.47 + i * (h * 0.04), w, 2, '#3f2f25');
    px(c, 0, 0, w, h * 0.06, '#2e231d');
    px(c, 0, h * 0.055, w, 6, '#241b16');

    px(c, w * 0.05, h * 0.09, w * 0.28, h * 0.15, '#6a5540');
    px(c, w * 0.07, h * 0.10, w * 0.24, h * 0.125, '#1c2433');
    for (i = 0; i < 20; i++) px(c, w * 0.075 + ((i * 29) % (w * 0.22)), h * 0.105 + ((i * 17) % (h * 0.10)), 2, 2, 'rgba(255,240,190,0.5)');
    px(c, w * 0.19, h * 0.10, 2, h * 0.125, '#6a5540');
    px(c, w * 0.07, h * 0.16, w * 0.24, 2, '#6a5540');

    px(c, w * 0.52, h * 0.10, w * 0.42, h * 0.15, '#4a3a2e');
    px(c, w * 0.54, h * 0.11, w * 0.38, h * 0.13, '#2a211a');
    for (i = 0; i < 3; i++) px(c, w * 0.56 + i * (w * 0.12), h * 0.118, w * 0.10, 14, '#6b5338');
    px(c, w * 0.54, h * 0.235, w * 0.38, 12, '#6b5338');

    var fx = w * 0.03, fy = h * 0.66;
    px(c, fx, fy, w * 0.26, h * 0.18, '#3a2b22');
    px(c, fx + 6, fy + 8, w * 0.26 - 12, h * 0.17, '#221a16');
    var flick = Math.floor(t * 8) % 3;
    px(c, fx + w * 0.06, fy + h * 0.07 + (flick === 1 ? 2 : 0), w * 0.14, h * 0.08, '#b8542c');
    px(c, fx + w * 0.09, fy + h * 0.04 + (flick === 2 ? 2 : 0), w * 0.08, h * 0.11, '#e07a34');
    px(c, fx + w * 0.11, fy + h * 0.07, w * 0.04, h * 0.07, '#ffc65c');
    A.glow(c, fx + w * 0.13, fy + h * 0.09, 40, '#ff9a3c', 0.03);

    px(c, w * 0.30, h * 0.57, w * 0.46, 12, '#6b5338');
    px(c, w * 0.32, h * 0.59, 8, h * 0.07, '#543f2b');
    px(c, w * 0.73, h * 0.59, 8, h * 0.07, '#543f2b');
    px(c, w * 0.42, h * 0.545, w * 0.14, 16, '#a8703c');
    px(c, w * 0.44, h * 0.533, w * 0.10, 9, '#c98a4a');
    px(c, w * 0.34, h * 0.548, w * 0.07, 12, '#d8c8a0');

    px(c, w * 0.16, h * 0.78, w * 0.68, h * 0.13, '#5c3b40');
    px(c, w * 0.19, h * 0.795, w * 0.62, h * 0.10, '#6b474d');
    for (i = 0; i < 6; i++) px(c, w * 0.22 + i * (w * 0.10), h * 0.80, 2, h * 0.09, '#5c3b40');
  };

  /* ---------------- V: the hallway at night ---------------- */
  A.roomHall = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#2b2635');
    px(c, 0, 0, w, h * 0.24, '#211d2a');
    px(c, 0, h * 0.24, w, h * 0.76, '#332e3f');
    for (i = 0; i < 24; i++) px(c, 0, h * 0.24 + i * (h * 0.032), w, 2, '#2c2837');
    var cx0 = w / 2 - w * 0.15, cw = w * 0.30;
    px(c, cx0, h * 0.24, cw, h * 0.76, '#472c31');
    px(c, cx0 + 10, h * 0.24, cw - 20, h * 0.76, '#58383d');
    px(c, 0, h * 0.235, w, 3, '#191622');

    var names = ['JUNE', 'AMOS', 'PIP', 'ELEANOR', 'THOMAS'];
    var wide = w > 400;
    for (i = 0; i < 5; i++) {
      var y = h * (0.05 + i * 0.155);
      var left = i % 2 === 0;
      var dx = left ? w * 0.02 : w * 0.80;
      var dw = w * 0.18;
      px(c, dx, y, dw, h * 0.115, '#3a2a1e');
      px(c, dx + 4, y + 4, dw - 8, h * 0.105, '#5c4330');
      px(c, dx + 4, y + 4, dw - 8, 3, '#6f523a');
      px(c, dx + 8, y + 10, dw - 16, h * 0.075, '#4d3826');
      px(c, dx + dw - 12, y + h * 0.055, 5, 5, '#e0cfa8');
      global.Font.draw(c, names[i], dx + dw / 2, y + h * 0.117, { color: '#8d8598', align: 'center', scale: 1 });
      px(c, dx + 10, y + h * 0.128, 16, 10, '#57516b');
      px(c, dx + 34, y + h * 0.128, 16, 10, '#57516b');
    }
    for (i = 0; i < 3; i++) {
      var sx = w / 2 + (wide ? cw / 2 + 8 : 0);
      var sy = h * (0.30 + i * 0.22);
      A.glow(c, sx, sy, 26, '#ffd166', 0.045);
      px(c, sx - 5, sy - 8, 10, 16, '#ffcf5c');
      px(c, sx - 7, sy - 12, 14, 4, '#c9b06a');
    }
    c.globalAlpha = 0.06;
    px(c, w * 0.42, h * 0.24, w * 0.16, h * 0.76, '#cfe0ff');
    c.globalAlpha = 1;
  };

  /* ---------------- VI: the cellar and the oldest door ---------------- */
  A.roomCellar = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#1d1a20');
    for (i = 0; i < 9; i++) px(c, 0, h * (0.08 + i * 0.1), w, 3, '#252128');
    for (i = 0; i < 8; i++) {
      px(c, (i * w * 0.21) % w, 0, 3, h, '#221e25');
    }
    var dx = w / 2 - w * 0.17, dw = w * 0.34, dy = h * 0.30, dh = h * 0.52;
    px(c, dx - 8, dy - 8, dw + 16, dh + 16, '#2a2229');
    px(c, dx, dy, dw, dh, '#3a2a1e');
    px(c, dx + 5, dy + 5, dw - 10, dh - 10, '#4c3726');
    for (i = 0; i < 14; i++) px(c, dx + 8 + ((i * 37) % (dw - 24)), dy + 10 + ((i * 53) % (dh - 30)), 10, 3, '#35261b');
    px(c, dx + dw - 22, dy + dh * 0.52, 7, 7, '#cbb27a');
    px(c, dx + dw * 0.25, dy + dh * 0.25, 10, 12, '#cbb27a');
    A.glow(c, dx + dw / 2, dy + dh * 0.5, 70, '#7d6a9e', 0.03);
    A.candle(c, w * 0.12, h * 0.42, t);
    A.candle(c, w * 0.84, h * 0.44, t + 1.4);
    for (i = 0; i < 3; i++) {
      px(c, w * 0.06, h * (0.62 + i * 0.09), w * 0.20, 6, '#3a3238');
      px(c, w * 0.74, h * (0.60 + i * 0.09), w * 0.20, 6, '#3a3238');
    }
  };

  /* ---------------- VII: the throne room ---------------- */
  A.roomChamber = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#100e16');
    px(c, 0, 0, w, h * 0.22, '#151220');
    A.glow(c, w / 2, h * 0.14, Math.min(w, h) * 0.5, '#4a3a6a', 0.02);
    for (i = 0; i < 26; i++) {
      var bx = (i * 71) % w;
      var bh = h * (0.08 + ((i * 37) % 60) / 300);
      px(c, bx, h * 0.86 - bh, 14, bh, i % 3 ? '#1b1724' : '#211c2b');
      px(c, bx, h * 0.86 - bh, 14, 3, '#2a2438');
    }
    px(c, 0, h * 0.86, w, h * 0.14, '#141119');
    for (i = 0; i < 40; i++) px(c, (i * 53) % w, h * 0.87 + ((i * 29) % (h * 0.11)), 12, 2, '#1c1824');
    for (i = 0; i < 16; i++) {
      var ox = ((i * 97) % w), oy = h * (0.06 + ((i * 41) % 60) / 200);
      c.globalAlpha = 0.5;
      px(c, ox, oy, 3, 3, '#7a6a9e');
      c.globalAlpha = 1;
    }
    var tw = w * 0.20;
    px(c, w / 2 - tw / 2, h * 0.245, tw, h * 0.30, '#241d33');
    px(c, w / 2 - tw / 2, h * 0.245, tw, 6, '#3a2f52');
    px(c, w / 2 - tw / 2 + 6, h * 0.26, tw - 12, h * 0.28, '#1b1628');
    A.candle(c, w * 0.08, h * 0.30, t);
    A.candle(c, w * 0.88, h * 0.30, t + 1.1);
    A.candle(c, w * 0.16, h * 0.62, t + 2.1);
    A.candle(c, w * 0.80, h * 0.62, t + 0.6);
  };

  /* ---------------- XI: the way back up ---------------- */
  A.roomStairs = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#191821');
    for (i = 0; i < 24; i++) px(c, 0, i * (h / 24), w, 2, '#211f2b');
    A.glow(c, w / 2, h * 0.09, Math.min(w, h) * 0.36, '#ffe9a8', 0.03);
    disc(c, w / 2, h * 0.075, w * 0.15, '#3a3746');
    disc(c, w / 2, h * 0.075, w * 0.12, '#4a4759');
    var steps = 14;
    for (i = 0; i < steps; i++) {
      var sw = w * (0.86 - i * 0.05);
      var sy = h * (0.94 - i * 0.058);
      px(c, w / 2 - sw / 2, sy, sw, h * 0.042, '#4a4759');
      px(c, w / 2 - sw / 2, sy, sw, 4, '#5d5a70');
      px(c, w / 2 - sw / 2, sy + h * 0.036, sw, 4, '#33313f');
    }
  };

  /* ---------------- XII: the garden ---------------- */
  A.roomGarden = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#5d8f4c');
    grass(c);
    for (i = 0; i < A.decor.petals.length; i++) {
      var p = A.decor.petals[i];
      if (p.y < h * 0.24) continue;
      px(c, p.x, p.y, 2, 2, p.c);
      px(c, p.x - 2, p.y + 2, 2, 2, p.c);
    }
    var wallH = h * 0.24;
    px(c, 0, 0, w, wallH, '#c9b393');
    px(c, 0, 0, w, wallH * 0.24, '#8a4f3f');
    px(c, 0, wallH * 0.22, w, 4, '#6d3c2f');
    for (i = 0; i < Math.round(w / 30); i++) px(c, 10 + i * 30, 4, 20, wallH * 0.18, '#9b5c4a');
    var dx = w / 2 - w * 0.11, dw = w * 0.22;
    px(c, dx, wallH * 0.22, dw, wallH * 0.78, '#5c4330');
    px(c, dx + 8, wallH * 0.26, dw - 16, wallH * 0.74, '#4a3524');
    px(c, dx + dw - 10, wallH * 0.68, 6, 6, '#e0cfa8');
    px(c, w * 0.08, wallH * 0.34, w * 0.11, wallH * 0.30, '#7fa8c4');
    px(c, w * 0.09, wallH * 0.37, w * 0.09, wallH * 0.23, '#a8cbe0');
    px(c, w * 0.81, wallH * 0.34, w * 0.11, wallH * 0.30, '#7fa8c4');
    px(c, w * 0.82, wallH * 0.37, w * 0.09, wallH * 0.23, '#a8cbe0');

    var pathX = w / 2 - w * 0.11, pathW = w * 0.22;
    for (i = 0; i < 26; i++) {
      px(c, pathX, h * 0.70 + i * (h * 0.012), pathW, h * 0.011, '#a89572');
      px(c, pathX + 6, h * 0.702 + i * (h * 0.012), pathW - 12, h * 0.006, '#bda887');
    }

    var wx = w / 2 - w * 0.22, ww2 = w * 0.44, wy = h * 0.38, wh = h * 0.24;
    px(c, wx, wy, ww2, wh, '#6a6472');
    px(c, wx - 4, wy - 4, ww2 + 8, 10, '#8b8594');
    px(c, wx - 4, wy + wh - 6, ww2 + 8, 10, '#8b8594');
    px(c, wx - 4, wy - 4, 10, wh + 8, '#8b8594');
    px(c, wx + ww2 - 6, wy - 4, 10, wh + 8, '#8b8594');
    px(c, wx + 8, wy + 6, ww2 - 16, wh - 12, '#14121a');
    px(c, wx + 12, wy + 10, ww2 - 24, 12, '#0b0a10');
    A.glow(c, w / 2, wy - 6, 38, '#ffb347', 0.04);
    A.candle(c, w / 2 - 26, wy - 18, t);
    A.candle(c, w / 2 + 10, wy - 14, t + 1.3);
    c.globalAlpha = 0.05;
    px(c, 0, h * 0.68, w, h * 0.32, '#ffe9a8');
    c.globalAlpha = 1;
  };

  /* ---------------- title backdrop ---------------- */
  A.titleBg = function (c, t) {
    var w = W(), h = H(), i;
    px(c, 0, 0, w, h, '#141021');
    for (i = 0; i < A.decor.motes.length; i++) {
      var m = A.decor.motes[i];
      c.globalAlpha = 0.1 + 0.08 * Math.sin(t * m.sp + m.ph);
      px(c, m.x, (m.y - (t * 14 * m.sp) % h + h) % h, 2, 2, '#e8dcff');
    }
    c.globalAlpha = 1;
    var floorY = h * 0.86;
    px(c, 0, floorY, w, h - floorY, '#1b1628');
    px(c, 0, floorY, w, 2, '#241d33');
    A.candle(c, w * 0.06, floorY - 32, t);
    A.candle(c, w * 0.15, floorY - 18, t + 1.2);
    A.candle(c, w * 0.83, floorY - 28, t + 2.4);
    A.candle(c, w * 0.92, floorY - 14, t + 0.7);
    for (i = 0; i < 10; i++) {
      var y = ((t * 30 + i * 63) % (h * 0.84)) | 0;
      px(c, w * (0.08 + i * 0.09), y, 2, 4, 'rgba(232,220,192,0.4)');
    }
  };

  /* ---------------- June, the girl in the hallway ---------------- */
  A.june = function (c, x, y, t) {
    var bob = Math.round(Math.sin((t || 0) * 1.6) * 1);
    var yy = y + bob;
    px(c, x + 8, yy + 2, 12, 10, '#f2e2c0');
    px(c, x + 10, yy + 5, 2, 2, '#2a2430');
    px(c, x + 16, yy + 5, 2, 2, '#2a2430');
    px(c, x + 8, yy, 12, 4, '#8a6a3a');
    px(c, x + 6, yy + 12, 16, 18, '#e8c75a');
    px(c, x + 6, yy + 12, 16, 3, '#f5dd8a');
    px(c, x + 2, yy + 16, 5, 9, '#e8c75a');
    px(c, x + 21, yy + 16, 5, 9, '#e8c75a');
    px(c, x + 8, yy + 30, 4, 7, '#e8dcc0');
    px(c, x + 16, yy + 30, 4, 7, '#e8dcc0');
    px(c, x + 10, yy + 18, 8, 8, '#6b5338');
    if (Math.floor((t || 0) * 2) % 7 === 0) A.glow(c, x + 14, yy + 18, 12, '#ffd166', 0.05);
  };

  /* ---------------- the heart ---------------- */
  A.heart = function (c, x, y, size, color) {
    var s = size || 2;
    var rows = [
      '01100110',
      '11111111',
      '11111111',
      '11111111',
      '01111110',
      '00111100',
      '00011000'
    ];
    c.fillStyle = color || '#ff5a6e';
    for (var r = 0; r < rows.length; r++) {
      for (var k = 0; k < rows[r].length; k++) {
        if (rows[r][k] === '1') c.fillRect(x + k * s, y + r * s, s, s);
      }
    }
  };
})(window);
