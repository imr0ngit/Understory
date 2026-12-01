/* All art for THE UNDERSTORY, drawn as pixels on a 640x360 canvas.
   No image files: every sprite, tile and UI element is code. */
(function (global) {
  'use strict';

  var W = 640, H = 360;
  var A = {};

  function px(c, x, y, w, h, col) {
    c.fillStyle = col;
    c.fillRect(x | 0, y | 0, w | 0, h | 0);
  }
  A.px = px;

  function lcg(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function disc(c, cx, cy, r, col) {
    c.fillStyle = col;
    for (var dy = -r; dy <= r; dy++) {
      var half = Math.floor(Math.sqrt(Math.max(0, r * r - dy * dy)));
      c.fillRect(cx - half, cy + dy, half * 2 + 1, 1);
    }
  }
  A.disc = disc;

  A.decor = { leaves: [], grass: [], motes: [], candles: [], petals: [] };

  A.init = function () {
    var r = lcg(20261201), i;
    for (i = 0; i < 760; i++) {
      var sh = r();
      A.decor.leaves.push({
        x: (r() * W) | 0, y: (r() * H) | 0,
        w: r() < 0.4 ? 3 : 2, h: r() < 0.6 ? 2 : 3,
        c: sh < 0.4 ? '#3a2d25' : (sh < 0.75 ? '#4a3a2e' : '#2e241e')
      });
    }
    for (i = 0; i < 460; i++) {
      A.decor.grass.push({
        x: (r() * W) | 0, y: (r() * H) | 0, w: 2,
        h: r() < 0.5 ? 4 : 6, c: r() < 0.5 ? '#6b9a55' : '#527f42'
      });
    }
    for (i = 0; i < 44; i++) {
      A.decor.motes.push({ x: (r() * W) | 0, y: (r() * H) | 0, ph: r() * 6.28, sp: 0.4 + r() });
    }
    A.decor.candles = [
      [56, 96], [124, 168], [40, 262], [196, 74], [520, 78], [592, 164],
      [548, 268], [430, 72], [92, 312], [500, 306], [356, 56], [614, 226]
    ].map(function (p, k) { return { x: p[0], y: p[1], ph: k * 1.3 }; });
    for (i = 0; i < 26; i++) {
      A.decor.petals.push({
        x: 8 + ((r() * (W - 16)) | 0), y: 120 + ((r() * 200) | 0),
        c: r() < 0.5 ? '#f2e2a0' : '#e8a7bc'
      });
    }
  };

  /* ---------------- shared pieces ---------------- */
  A.panel = function (c, x, y, w, h, fill, border) {
    fill = fill || '#151221';
    border = border || '#f2e8d5';
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
    c.fillStyle = border;
    c.fillRect(x + 2, y, w - 4, 2);
    c.fillRect(x + 2, y + h - 2, w - 4, 2);
    c.fillRect(x, y + 2, 2, h - 4);
    c.fillRect(x + w - 2, y + 2, 2, h - 4);
    c.fillStyle = 'rgba(0,0,0,0.28)';
    c.fillRect(x + 4, y + 4, w - 8, 2);
    c.fillRect(x + 4, y + 4, 2, h - 8);
  };

  A.glow = function (c, x, y, size, color, alpha) {
    c.save();
    c.globalAlpha = alpha === undefined ? 0.05 : alpha;
    c.fillStyle = color;
    for (var i = size; i > 0; i -= 2) {
      c.fillRect((x - i) | 0, (y - i * 0.62) | 0, i * 2, (i * 1.24) | 0);
    }
    c.restore();
  };

  A.candle = function (c, x, y, t) {
    var flick = Math.floor((t || 0) * 7) % 2;
    A.glow(c, x + 4, y + 2, 22, '#ffb347', 0.035);
    px(c, x + 1, y + 8, 8, 16, '#e8dcc0');
    px(c, x + 1, y + 8, 2, 16, '#faf3e0');
    px(c, x + 1, y + 24, 10, 3, '#b0a07e');
    px(c, x + 3, y + 3, 4, 7, '#ffcf5c');
    px(c, x + 4, y + 5, 2, 4, '#fff6cf');
    if (flick) {
      px(c, x + 2, y + 4, 2, 3, '#ff8c3c');
      px(c, x + 7, y + 5, 2, 3, '#ff8c3c');
    }
  };

  /* ---------------- Wren ---------------- */
  A.wren = function (c, x, y, dir, frame, moving) {
    x |= 0; y |= 0;
    var step = moving ? frame : 0;
    var lh = 10 - (moving ? step * 2 : 0);
    var rh = 10 - (moving ? (1 - step) * 2 : 0);

    px(c, x + 3, y + 33, 22, 3, 'rgba(0,0,0,0.28)');

    px(c, x + 6, y + 26, 7, lh, '#3b2f27');
    px(c, x + 15, y + 26, 7, rh, '#3b2f27');
    px(c, x + 6, y + 24 + lh, 7, 2, '#241c17');
    px(c, x + 15, y + 24 + rh, 7, 2, '#241c17');

    px(c, x + 4, y + 11, 20, 17, '#dcae4e');
    px(c, x + 4, y + 11, 20, 3, '#f2cd7c');
    px(c, x + 4, y + 24, 20, 4, '#b8873a');
    px(c, x + 13, y + 15, 2, 9, '#b8873a');
    px(c, x + 5, y + 26, 18, 2, '#a57a2c');

    px(c, x + 1, y + 13, 4, 11, '#c99a3f');
    px(c, x + 23, y + 13, 4, 11, '#c99a3f');
    px(c, x + 1, y + 22, 4, 4, '#e8b48c');
    px(c, x + 23, y + 22, 4, 4, '#e8b48c');

    px(c, x + 6, y + 11, 16, 3, '#c25b4a');
    px(c, x + 17, y + 13, 4, 8, '#a84a3b');

    px(c, x + 7, y, 14, 12, '#f3c9a2');
    px(c, x + 6, y - 1, 16, 5, '#4b3025');
    px(c, x + 6, y + 4, 3, 7, '#4b3025');
    px(c, x + 19, y + 4, 3, 7, '#4b3025');
    px(c, x + 8, y, 9, 2, '#5e3d2e');

    if (dir === 'up') {
      px(c, x + 7, y, 14, 12, '#4b3025');
      px(c, x + 8, y, 9, 2, '#5e3d2e');
      px(c, x + 7, y + 10, 14, 2, '#3e2a21');
    } else if (dir === 'left') {
      px(c, x + 9, y + 6, 2, 4, '#2b1d17');
      px(c, x + 7, y + 9, 4, 2, '#d9a87f');
      px(c, x + 18, y + 2, 4, 8, '#4b3025');
    } else if (dir === 'right') {
      px(c, x + 16, y + 6, 2, 4, '#2b1d17');
      px(c, x + 16, y + 9, 4, 2, '#d9a87f');
      px(c, x + 6, y + 2, 4, 8, '#4b3025');
    } else {
      px(c, x + 10, y + 6, 2, 4, '#2b1d17');
      px(c, x + 16, y + 6, 2, 4, '#2b1d17');
      px(c, x + 12, y + 10, 4, 2, '#d9a87f');
    }
  };

  /* ---------------- Moth ---------------- */
  A.moth = function (c, x, y, t) {
    var cx = (x | 0) + 22, cy = (y | 0) + 22;
    var flap = Math.floor((t || 0) / 0.26) % 2;
    var spread = flap ? 12 : 18;

    px(c, cx - spread - 6, cy - 13, spread + 2, 15, '#c9b8d8');
    px(c, cx + 4, cy - 13, spread + 2, 15, '#c9b8d8');
    px(c, cx - spread - 2, cy + 2, spread, 10, '#b3a1c6');
    px(c, cx + 2, cy + 2, spread, 10, '#b3a1c6');
    px(c, cx - spread - 2, cy - 9, 5, 5, '#e5daf2');
    px(c, cx + spread - 3, cy - 9, 5, 5, '#e5daf2');
    px(c, cx - spread + 2, cy + 5, 3, 3, '#d8caea');
    px(c, cx + spread - 2, cy + 5, 3, 3, '#d8caea');

    px(c, cx - 4, cy - 12, 8, 26, '#9b8ab2');
    px(c, cx - 4, cy - 12, 8, 2, '#d8caea');
    px(c, cx - 2, cy - 2, 4, 2, '#7f7196');
    px(c, cx - 2, cy + 6, 4, 2, '#7f7196');

    px(c, cx - 4, cy - 19, 8, 8, '#b3a1c6');
    px(c, cx - 3, cy - 16, 2, 3, '#2b1d17');
    px(c, cx + 1, cy - 16, 2, 3, '#2b1d17');
    px(c, cx - 8, cy - 26, 2, 9, '#d8caea');
    px(c, cx + 6, cy - 26, 2, 9, '#d8caea');
    px(c, cx - 12, cy - 28, 6, 3, '#d8caea');
    px(c, cx + 8, cy - 28, 6, 3, '#d8caea');
  };

  /* ---------------- Kettle ---------------- */
  A.kettle = function (c, x, y, t) {
    x |= 0; y |= 0;
    var puff = Math.floor((t || 0) / 0.5) % 3;

    px(c, x + 6, y + 40, 34, 4, 'rgba(0,0,0,0.28)');

    px(c, x + 6, y + 14, 30, 26, '#c47a4a');
    px(c, x + 8, y + 12, 26, 4, '#d68e5c');
    px(c, x + 6, y + 36, 30, 4, '#8a4f2e');
    px(c, x + 8, y + 16, 4, 20, '#d68e5c');
    px(c, x + 14, y + 7, 14, 5, '#d68e5c');
    px(c, x + 19, y + 3, 4, 4, '#8a4f2e');
    px(c, x + 36, y + 18, 5, 4, '#c47a4a');
    px(c, x + 40, y + 12, 4, 8, '#c47a4a');
    px(c, x + 2, y + 16, 4, 12, '#8a4f2e');
    px(c, x, y + 13, 4, 4, '#8a4f2e');
    px(c, x + 10, y + 40, 6, 3, '#6b3f26');
    px(c, x + 26, y + 40, 6, 3, '#6b3f26');

    px(c, x + 15, y + 22, 3, 4, '#3a2418');
    px(c, x + 25, y + 22, 3, 4, '#3a2418');
    px(c, x + 18, y + 29, 7, 2, '#3a2418');
    px(c, x + 11, y + 27, 2, 2, '#e3a684');
    px(c, x + 30, y + 27, 2, 2, '#e3a684');

    c.save();
    c.globalAlpha = 0.45;
    px(c, x + 18, y - 4 - puff, 3, 3, '#cfd6d8');
    px(c, x + 16, y - 10 - puff, 4, 3, '#cfd6d8');
    px(c, x + 21, y - 16 + puff, 3, 4, '#cfd6d8');
    c.restore();
  };

  /* ---------------- Coat ---------------- */
  A.coat = function (c, x, y, t) {
    x |= 0;
    y = (y | 0) + Math.round(Math.sin((t || 0) * 2) * 2);
    px(c, x + 6, y + 46, 28, 3, 'rgba(0,0,0,0.26)');
    px(c, x + 2, y + 14, 8, 20, '#5f4254');
    px(c, x + 30, y + 14, 8, 20, '#5f4254');
    px(c, x + 8, y + 10, 24, 34, '#7a5568');
    px(c, x + 8, y + 10, 24, 4, '#8d6579');
    px(c, x + 8, y + 40, 24, 4, '#5f4254');
    px(c, x + 8, y + 2, 7, 9, '#8d6579');
    px(c, x + 25, y + 2, 7, 9, '#8d6579');
    px(c, x + 18, y + 12, 4, 30, '#54394a');
    px(c, x + 22, y + 18, 3, 3, '#e8d6aa');
    px(c, x + 22, y + 26, 3, 3, '#e8d6aa');
    px(c, x + 22, y + 34, 3, 3, '#e8d6aa');
    px(c, x + 10, y + 28, 2, 2, '#8d6579');
  };

  /* ---------------- Warden ---------------- */
  A.warden = function (c, x, y) {
    x |= 0; y |= 0;
    px(c, x + 8, y + 66, 36, 6, 'rgba(0,0,0,0.26)');
    px(c, x + 10, y + 36, 32, 30, '#8aa07f');
    px(c, x + 10, y + 36, 32, 4, '#9cb391');
    px(c, x + 6, y + 62, 40, 4, '#6f8466');
    px(c, x + 16, y + 36, 18, 26, '#e8ddc8');
    px(c, x + 16, y + 36, 18, 2, '#f6efdd');
    px(c, x + 10, y + 16, 32, 22, '#8aa07f');
    px(c, x + 10, y + 16, 32, 3, '#9cb391');
    px(c, x + 8, y + 13, 36, 9, '#6f8466');
    px(c, x + 4, y + 24, 8, 18, '#8aa07f');
    px(c, x + 40, y + 24, 8, 18, '#8aa07f');
    px(c, x + 4, y + 40, 7, 7, '#e8c8a4');
    px(c, x + 41, y + 40, 7, 7, '#e8c8a4');
    px(c, x + 16, y + 2, 20, 14, '#e8c8a4');
    px(c, x + 16, y, 20, 4, '#a8a89a');
    px(c, x + 13, y + 4, 4, 12, '#a8a89a');
    px(c, x + 35, y + 4, 4, 12, '#a8a89a');
    px(c, x + 21, y + 8, 3, 4, '#3b3129');
    px(c, x + 30, y + 8, 3, 4, '#3b3129');
    px(c, x + 25, y + 13, 5, 2, '#c2a184');
    px(c, x + 34, y + 40, 2, 9, '#d9b44a');
    px(c, x + 36, y + 48, 6, 2, '#d9b44a');
    px(c, x + 40, y + 40, 2, 7, '#d9b44a');
    px(c, x + 20, y + 46, 5, 3, '#fff6e0');
    px(c, x + 26, y + 40, 4, 2, '#fff6e0');
  };

  /* ---------------- The Hollow ---------------- */
  A.hollow = function (c, x, y, t) {
    x |= 0;
    y = (y | 0) + Math.round(Math.sin((t || 0) * 1.4) * 2);
    var i;
    px(c, x + 8, y + 82, 44, 6, 'rgba(0,0,0,0.35)');
    px(c, x + 10, y + 26, 40, 56, '#2a2438');
    px(c, x + 14, y + 14, 32, 16, '#221d2e');
    px(c, x + 2, y + 30, 10, 24, '#3a3247');
    px(c, x + 48, y + 30, 10, 24, '#3a3247');
    px(c, x + 20, y + 18, 5, 62, '#4f5a3f');
    px(c, x + 36, y + 18, 5, 62, '#4f5a3f');
    px(c, x + 6, y + 22, 10, 8, '#7a4a3a');
    px(c, x + 44, y + 22, 10, 8, '#5a5a7a');
    px(c, x - 4, y + 16, 6, 26, '#c9c9a8');
    px(c, x + 54, y + 16, 6, 26, '#c9c9a8');
    px(c, x + 8, y + 6, 5, 16, '#c9c9a8');
    px(c, x + 46, y + 6, 5, 16, '#c9c9a8');
    px(c, x + 16, y - 2, 24, 20, '#1a1622');
    px(c, x + 21, y + 4, 5, 5, '#7fe3c3');
    px(c, x + 32, y + 4, 5, 5, '#7fe3c3');
    px(c, x + 23, y + 11, 3, 2, '#3c6b5e');
    px(c, x + 30, y + 11, 3, 2, '#3c6b5e');
    for (i = 0; i < 12; i++) {
      px(c, x + 12 + ((i * 11) % 38), y + 34 + ((i * 13) % 44), 4, 2, i % 2 ? '#4a4258' : '#5c5470');
    }
    px(c, x + 16, y + 60, 4, 4, '#e8d6aa');
    px(c, x + 40, y + 54, 4, 4, '#e8d6aa');
    px(c, x + 30, y + 72, 4, 4, '#c9b8d8');
  };

  /* ---------------- small things ---------------- */
  A.smoke = function (c, x, y, t) {
    x |= 0;
    y = (y | 0) + Math.round(Math.sin((t || 0) * 1.8) * 2);
    c.save();
    c.globalAlpha = 0.8;
    px(c, x + 10, y + 8, 20, 28, '#cfc4e0');
    px(c, x + 12, y + 2, 16, 10, '#e2d9f0');
    px(c, x + 16, y + 8, 3, 3, '#3b3550');
    px(c, x + 24, y + 8, 3, 3, '#3b3550');
    px(c, x + 18, y + 14, 6, 2, '#8a80a8');
    px(c, x + 12, y + 34, 6, 4, '#b8aecd');
    px(c, x + 22, y + 36, 6, 4, '#a89dbe');
    px(c, x + 14, y + 10, 2, 18, '#e2d9f0');
    c.restore();
  };

  A.horse = function (c, x, y, t) {
    x |= 0; y |= 0;
    var bob = Math.round(Math.sin((t || 0) * 2) * 1);
    px(c, x + 4, y + 26, 32, 4, 'rgba(0,0,0,0.25)');
    px(c, x + 8, y + 10 + bob, 24, 12, '#c9a06a');
    px(c, x + 8, y + 10 + bob, 24, 3, '#dbb47f');
    px(c, x + 26, y + 2 + bob, 10, 10, '#c9a06a');
    px(c, x + 30, y + 5 + bob, 3, 3, '#2b1d17');
    px(c, x + 2, y + 8 + bob, 8, 8, '#c9a06a');
    px(c, x + 10, y + 20 + bob, 4, 6, '#a37f4e');
    px(c, x + 24, y + 20 + bob, 4, 6, '#a37f4e');
    disc(c, x + 12, y + 27, 4, '#5c4630');
    disc(c, x + 28, y + 27, 4, '#5c4630');
    px(c, x + 14, y + 14 + bob, 4, 2, '#a37f4e');
  };

  A.bird = function (c, x, y, t) {
    x |= 0; y |= 0;
    var bob = Math.round(Math.sin((t || 0) * 1.6) * 1);
    px(c, x + 2, y + 14, 14, 4, 'rgba(0,0,0,0.22)');
    px(c, x + 4, y + 2 + bob, 10, 10, '#b89468');
    px(c, x + 12, y + 4 + bob, 6, 6, '#b89468');
    px(c, x + 16, y + 5 + bob, 4, 2, '#e0a24a');
    px(c, x + 2, y + 6 + bob, 6, 6, '#8f7048');
    px(c, x + 8, y + 12 + bob, 6, 3, '#a37f4e');
    px(c, x + 6, y + 4 + bob, 2, 2, '#2b1d17');
  };

  A.teacup = function (c, x, y, t) {
    x |= 0; y |= 0;
    var shim = Math.sin((t || 0) * 3) * 0.5;
    px(c, x + 2, y + 14, 16, 3, 'rgba(0,0,0,0.22)');
    px(c, x + 2, y + 4, 14, 11, '#e8ddc8');
    px(c, x + 2, y + 4, 14, 2, '#f6efdd');
    px(c, x + 16, y + 6, 5, 6, '#d8ccb4');
    px(c, x + 4, y + 6, 10, 3, '#6b4a3a');
    px(c, x + 6, y + 1 + Math.round(shim), 2, 3, 'rgba(220,220,230,0.35)');
  };

  A.balloon = function (c, x, y, t) {
    x |= 0;
    y = (y | 0) + Math.round(Math.sin((t || 0) * 1.1) * 3);
    disc(c, x + 12, y + 12, 11, '#c9484a');
    disc(c, x + 10, y + 9, 4, '#e07072');
    px(c, x + 11, y + 22, 3, 3, '#8f2f31');
    var i;
    for (i = 0; i < 12; i++) px(c, x + 12 - i, y + 25 + i * 4, 2, 4, 'rgba(220,214,200,0.35)');
  };

  /* ---------------- item icons ---------------- */
  A.icons = {
    SPOON: function (c, x, y) {
      px(c, x + 6, y + 1, 5, 6, '#e2e9ec');
      px(c, x + 5, y + 7, 7, 5, '#cfd6d8');
      px(c, x + 7, y + 11, 3, 9, '#b8c0c4');
      px(c, x + 7, y + 2, 2, 4, '#f6fafb');
    },
    BUTTON: function (c, x, y) {
      disc(c, x + 9, y + 10, 8, '#e0cfa8');
      disc(c, x + 9, y + 10, 6, '#c8b58c');
      px(c, x + 6, y + 7, 2, 2, '#7c6a48');
      px(c, x + 10, y + 9, 2, 2, '#7c6a48');
      px(c, x + 7, y + 12, 2, 2, '#7c6a48');
      px(c, x + 11, y + 13, 2, 2, '#7c6a48');
    },
    BIRD: function (c, x, y) {
      px(c, x + 4, y + 5, 10, 9, '#b89468');
      px(c, x + 11, y + 3, 6, 6, '#b89468');
      px(c, x + 16, y + 5, 4, 2, '#e0a24a');
      px(c, x + 2, y + 8, 5, 5, '#8f7048');
      px(c, x + 7, y + 3, 2, 2, '#2b1d17');
    },
    CANDLE: function (c, x, y) {
      px(c, x + 6, y + 6, 7, 14, '#f2e6c8');
      px(c, x + 6, y + 6, 2, 14, '#fbf5e4');
      px(c, x + 5, y + 19, 9, 3, '#b09a6a');
      px(c, x + 8, y + 1, 3, 5, '#ffcf5c');
      px(c, x + 9, y + 3, 1, 3, '#fff6cf');
    }
  };

  /* ---------------- rooms ---------------- */
  A.roomFall = function (c, t) {
    var i, l;
    px(c, 0, 0, W, H, '#241d22');
    for (i = 0; i < 20; i++) {
      var w2 = 150 - i * 7;
      if (w2 <= 0) break;
      c.globalAlpha = 0.02 + 0.014 * i;
      px(c, 320 - w2 / 2, i * 7, w2, 7, '#ffe9a8');
    }
    c.globalAlpha = 1;
    for (i = 0; i < A.decor.leaves.length; i++) {
      l = A.decor.leaves[i];
      px(c, l.x, l.y, l.w, l.h, l.c);
    }
    var roots = [36, 84, 140, 500, 556, 612];
    for (i = 0; i < roots.length; i++) {
      var rx = roots[i];
      for (var k = 0; k < 14; k++) px(c, rx + Math.round(Math.sin(k * 0.7) * 4), k * 7, 4, 7, k < 8 ? '#3a2c23' : '#4a382c');
    }
    px(c, 262, 250, 116, 7, '#3d3026');
    px(c, 272, 243, 96, 7, '#4a3a2e');
    px(c, 286, 240, 68, 4, '#5a4634');
  };

  A.roomForest = function (c, t) {
    var i, y, x;
    px(c, 0, 0, W, H, '#1a231e');
    var trunks = [56, 168, 286, 420, 528, 612];
    for (i = 0; i < trunks.length; i++) {
      x = trunks[i];
      px(c, x, 0, 30, 118, '#3a2f2a');
      px(c, x, 0, 6, 118, '#4a3c34');
      px(c, x + 24, 0, 6, 118, '#2e2622');
      px(c, x - 16, 0, 16, 8, '#4a3c34');
      px(c, x + 30, 0, 16, 8, '#4a3c34');
      px(c, x - 6, 0, 8, 14, '#4a3c34');
      px(c, x + 28, 0, 8, 14, '#4a3c34');
      px(c, x + 8, 44, 14, 16, '#ffcf5c');
      px(c, x + 8, 44, 14, 2, '#7a5a2a');
      px(c, x + 14, 44, 2, 16, '#7a5a2a');
      c.globalAlpha = 0.06;
      px(c, x + 2, 42, 26, 20, '#ffcf5c');
      c.globalAlpha = 1;
    }
    for (i = 0; i < A.decor.candles.length; i++) {
      var cd = A.decor.candles[i];
      if (cd.x > 250 && cd.x < 390) continue;
      A.candle(c, cd.x, cd.y, t + cd.ph);
    }
    for (y = 40; y < H; y += 16) {
      px(c, 292, y, 56, 14, '#2c3730');
      px(c, 292, y, 56, 2, '#37453c');
      px(c, 300, y + 6, 8, 2, '#39473e');
      px(c, 330, y + 10, 10, 2, '#39473e');
    }
    px(c, 0, 200, W, 54, '#0d1412');
    for (i = 0; i < 30; i++) {
      px(c, (i * 53) % W, 206 + ((i * 17) % 42), 10, 2, 'rgba(120,160,150,0.14)');
    }
    px(c, 250, 190, 140, 14, '#5c4630');
    for (i = 0; i < 7; i++) px(c, 254 + i * 20, 190, 4, 14, '#463526');
    px(c, 250, 204, 140, 30, '#6b5338');
    for (i = 0; i < 7; i++) px(c, 254 + i * 20, 204, 4, 30, '#543f2b');
    px(c, 250, 232, 140, 6, '#3d2f22');
  };

  A.roomClearing = function (c, t) {
    var i;
    px(c, 0, 0, W, H, '#202a22');
    for (i = 0; i < A.decor.grass.length; i++) {
      var g = A.decor.grass[i];
      px(c, g.x, g.y, g.w, g.h, g.c);
    }
    px(c, 226, 40, 8, 130, '#4a3c34');
    px(c, 386, 40, 8, 130, '#4a3c34');
    px(c, 226, 36, 168, 8, '#5a4a3e');
    var coats = ['#7a5568', '#4a5a6a', '#6a5a3a', '#5a3a3a', '#3a4a3a'];
    for (i = 0; i < coats.length; i++) {
      px(c, 240 + i * 30, 44, 22, 44, coats[i]);
      px(c, 240 + i * 30, 44, 22, 3, 'rgba(255,255,255,0.12)');
      px(c, 249 + i * 30, 42, 4, 4, '#8d8598');
    }
    px(c, 20, 300, 600, 3, '#2b362c');
    for (i = 0; i < 18; i++) {
      px(c, 30 + i * 34, 292 + ((i * 7) % 10), 6, 2, '#2b362c');
    }
  };

  A.roomVillage = function (c, t) {
    var i;
    px(c, 0, 0, W, H, '#2a2620');
    px(c, 0, 250, W, 110, '#332d26');
    for (i = 0; i < 40; i++) px(c, (i * 37) % W, 254 + ((i * 23) % 100), 14, 2, '#3a332b');

    function house(x, w, h, wall, roof) {
      px(c, x, 250 - h, w, h, wall);
      px(c, x - 8, 250 - h - 18, w + 16, 18, roof);
      px(c, x - 4, 250 - h - 24, w + 8, 8, roof);
      px(c, x + 10, 250 - 40, 18, 40, '#4a3524');
      px(c, x + 22, 250 - 24, 3, 3, '#e0cfa8');
      px(c, x + w - 34, 250 - h + 14, 16, 16, '#7fa8c4');
      px(c, x + w - 32, 250 - h + 16, 12, 12, '#a8cbe0');
    }
    house(30, 150, 110, '#c9b393', '#8a4f3f');
    house(230, 170, 130, '#bdae94', '#6d4a5a');
    house(450, 160, 100, '#c9b393', '#7a5a3f');

    px(c, 470, 120, 6, 130, '#6b6b78');
    px(c, 456, 112, 34, 8, '#8b8594');
    A.glow(c, 473, 120, 26, '#ffd166', 0.05);
    px(c, 464, 118, 18, 6, '#ffcf5c');
    for (i = 0; i < 4; i++) px(c, 30 + i * 160, 268 + (i % 2) * 8, 40, 3, '#3d362d');
  };

  A.roomHouse = function (c, t) {
    var i;
    px(c, 0, 0, W, H, '#3a2c24');
    px(c, 0, 240, W, 120, '#4a382c');
    for (i = 0; i < 8; i++) px(c, 0, 240 + i * 15, W, 2, '#3f2f25');
    px(c, 0, 0, W, 40, '#2e231d');
    px(c, 0, 36, W, 6, '#241b16');

    px(c, 80, 66, 104, 78, '#6a5540');
    px(c, 88, 74, 88, 62, '#1c2433');
    for (i = 0; i < 20; i++) {
      px(c, 92 + ((i * 29) % 78), 78 + ((i * 17) % 52), 2, 2, 'rgba(255,240,190,0.5)');
    }
    px(c, 132, 74, 2, 62, '#6a5540');
    px(c, 88, 102, 88, 2, '#6a5540');

    px(c, 420, 60, 200, 92, '#4a3a2e');
    px(c, 426, 66, 188, 80, '#2a211a');
    for (i = 0; i < 4; i++) {
      px(c, 440 + i * 44, 70, 36, 14, '#6b5338');
    }
    px(c, 430, 130, 180, 12, '#6b5338');

    A.glow(c, 200, 300, 110, '#ff9a3c', 0.03);
    px(c, 120, 300, 400, 46, '#5c3b40');
    px(c, 132, 306, 376, 34, '#6b474d');
    for (i = 0; i < 6; i++) px(c, 140 + i * 62, 310, 2, 26, '#5c3b40');

    px(c, 230, 250, 180, 10, '#6b5338');
    px(c, 236, 260, 8, 40, '#543f2b');
    px(c, 396, 260, 8, 40, '#543f2b');
    px(c, 300, 238, 40, 12, '#a8703c');
    px(c, 306, 232, 28, 8, '#c98a4a');
    px(c, 250, 240, 26, 10, '#d8c8a0');
    px(c, 348, 240, 16, 12, '#c9a24a');
    px(c, 360, 244, 14, 10, '#e0d0a8');
  };

  A.roomHall = function (c, t) {
    var i, x;
    px(c, 0, 0, W, H, '#2f2a36');
    px(c, 0, 30, W, 150, '#26222e');
    px(c, 0, 176, W, 184, '#3a3442');
    for (i = 0; i < 12; i++) px(c, 0, 176 + i * 16, W, 2, '#332e3c');
    px(c, 170, 176, 300, 184, '#4a2f33');
    px(c, 180, 176, 280, 184, '#5c3b40');
    px(c, 0, 176, W, 2, '#1c1824');

    var doors = [
      { x: 40, n: 'JUNE' }, { x: 156, n: 'AMOS' }, { x: 272, n: 'LITTLE PIP' },
      { x: 388, n: 'ELEANOR' }, { x: 504, n: 'THOMAS' }
    ];
    for (i = 0; i < doors.length; i++) {
      x = doors[i].x;
      px(c, x, 34, 76, 92, '#3a2a1e');
      px(c, x + 4, 38, 68, 86, '#5c4330');
      px(c, x + 4, 38, 68, 3, '#6f523a');
      px(c, x + 10, 46, 56, 70, '#4d3826');
      px(c, x + 56, 84, 5, 5, '#e0cfa8');
      Font.draw(c, doors[i].n, x + 38, 130, { color: '#8d8598', align: 'center', scale: 1 });
      px(c, x + 16, 148, 16, 12, '#57516b');
      px(c, x + 44, 148, 16, 12, '#57516b');
      px(c, x + 16, 146, 16, 3, '#6a6480');
      px(c, x + 44, 146, 16, 3, '#6a6480');
    }
    for (i = 0; i < 3; i++) {
      var sx = 120 + i * 200;
      A.glow(c, sx, 60, 26, '#ffd166', 0.04);
      px(c, sx - 4, 54, 10, 16, '#ffcf5c');
      px(c, sx - 6, 50, 14, 4, '#c9b06a');
      px(c, sx - 4, 70, 10, 3, '#c9b06a');
    }
  };

  A.roomStairs = function (c, t) {
    var i;
    px(c, 0, 0, W, H, '#191821');
    for (i = 0; i < 12; i++) {
      px(c, 0, i * 30, W, 2, '#211f2b');
    }
    A.glow(c, 470, 90, 90, '#ffe9a8', 0.03);
    disc(c, 470, 90, 54, '#3a3746');
    disc(c, 470, 90, 44, '#4a4759');
    for (i = 0; i < 9; i++) {
      var y = 320 - i * 22;
      px(c, 150 + i * 26, y, 190 - i * 6, 16, '#4a4759');
      px(c, 150 + i * 26, y, 190 - i * 6, 3, '#5d5a70');
      px(c, 150 + i * 26, y + 14, 190 - i * 6, 3, '#33313f');
    }
    px(c, 300, 0, 4, 120, '#4a4759');
    for (i = 0; i < 6; i++) px(c, 300, 20 + i * 20, 60, 3, '#3a3746');
  };

  A.roomGarden = function (c, t) {
    var i;
    px(c, 0, 0, W, H, '#5d8f4c');
    for (i = 0; i < A.decor.grass.length; i++) {
      var g = A.decor.grass[i];
      px(c, g.x, g.y, g.w, g.h, g.c);
    }
    for (i = 0; i < A.decor.petals.length; i++) {
      var p = A.decor.petals[i];
      px(c, p.x, p.y, 2, 2, p.c);
      px(c, p.x - 2, p.y + 2, 2, 2, p.c);
    }
    px(c, 0, 0, 250, 120, '#c9b393');
    px(c, 0, 0, 250, 34, '#8a4f3f');
    px(c, 0, 32, 250, 4, '#6d3c2f');
    for (i = 0; i < 9; i++) px(c, 12 + i * 27, 4, 18, 26, '#9b5c4a');
    px(c, 96, 34, 44, 86, '#5c4330');
    px(c, 102, 40, 32, 80, '#4a3524');
    px(c, 126, 78, 5, 5, '#e0cfa8');
    px(c, 40, 44, 26, 26, '#7fa8c4');
    px(c, 44, 48, 18, 18, '#a8cbe0');
    px(c, 180, 44, 26, 26, '#7fa8c4');
    px(c, 184, 48, 18, 18, '#a8cbe0');

    for (i = 0; i < 22; i++) {
      px(c, 268, 210 + i * 6, 104, 6, '#a89572');
      px(c, 274, 212 + i * 6, 92, 3, '#bda887');
    }

    px(c, 250, 96, 140, 108, '#6a6472');
    px(c, 246, 92, 148, 10, '#8b8594');
    px(c, 246, 194, 148, 10, '#8b8594');
    px(c, 246, 92, 10, 112, '#8b8594');
    px(c, 384, 92, 10, 112, '#8b8594');
    px(c, 256, 102, 128, 92, '#14121a');
    px(c, 260, 106, 120, 10, '#0b0a10');
    A.glow(c, 320, 90, 40, '#ffb347', 0.04);
    A.candle(c, 306, 78, t);
    A.candle(c, 326, 82, t + 1.3);

    c.globalAlpha = 0.05;
    px(c, 0, 210, W, 150, '#ffe9a8');
    c.globalAlpha = 1;
  };

  A.titleBg = function (c, t) {
    var i;
    px(c, 0, 0, W, H, '#141021');
    for (i = 0; i < A.decor.motes.length; i++) {
      var m = A.decor.motes[i];
      c.globalAlpha = 0.1 + 0.08 * Math.sin(t * m.sp + m.ph);
      px(c, m.x, (m.y - (t * 7 * m.sp) % H + H) % H, 2, 2, '#e8dcff');
    }
    c.globalAlpha = 1;
    px(c, 0, 300, W, 60, '#1b1628');
    px(c, 0, 300, W, 2, '#241d33');
    A.candle(c, 26, 268, t);
    A.candle(c, 60, 284, t + 1.2);
    A.candle(c, 566, 272, t + 2.4);
    A.candle(c, 600, 288, t + 0.7);
    for (i = 0; i < 10; i++) {
      var y = ((t * 22 + i * 47) % 340) | 0;
      px(c, 120 + i * 44, y, 2, 4, 'rgba(232,220,192,0.4)');
    }
  };

  /* ---------------- UI ---------------- */
  A.joystick = function (c, cx, cy, r, kx, ky, active) {
    c.save();
    c.globalAlpha = active ? 0.9 : 0.72;
    disc(c, cx, cy, r + 2, 'rgba(12,10,18,0.55)');
    disc(c, cx, cy, r, active ? 'rgba(58,51,80,0.85)' : 'rgba(30,26,44,0.75)');
    disc(c, cx, cy, r - 4, 'rgba(14,12,22,0.6)');
    for (var a = 0; a < 8; a++) {
      var ang = a * Math.PI / 4;
      px(c, cx + Math.cos(ang) * (r - 8) - 1, cy + Math.sin(ang) * (r - 8) - 1, 3, 3, 'rgba(242,232,213,0.35)');
    }
    var kx2 = cx + kx, ky2 = cy + ky;
    disc(c, kx2, ky2, 18, 'rgba(10,8,16,0.6)');
    disc(c, kx2, ky2, 15, active ? '#6b5f92' : '#4a4260');
    disc(c, kx2 - 4, ky2 - 4, 5, 'rgba(242,232,213,0.35)');
    c.restore();
  };

  A.actButton = function (c, x, y, w, h, pressed, label, highlight) {
    var fill = pressed ? 'rgba(74,66,102,0.92)' : 'rgba(24,21,36,0.78)';
    var border = pressed ? '#ffd166' : (highlight ? '#ffd166' : 'rgba(242,232,213,0.55)');
    A.panel(c, x, y, w, h, fill, border);
    Font.draw(c, label, x + w / 2, y + h / 2 - 10, {
      color: pressed ? '#fff6e0' : 'rgba(240,232,214,0.95)',
      align: 'center', scale: 2
    });
  };

  A.iconSound = function (c, x, y, on) {
    var col = 'rgba(232,220,192,0.9)';
    px(c, x, y + 6, 4, 6, col);
    px(c, x + 4, y + 3, 3, 12, col);
    px(c, x + 7, y + 2, 2, 14, col);
    if (on) {
      px(c, x + 11, y + 4, 2, 2, col);
      px(c, x + 13, y + 2, 2, 3, col);
      px(c, x + 11, y + 10, 2, 2, col);
      px(c, x + 13, y + 11, 2, 3, col);
    } else {
      px(c, x + 11, y + 4, 2, 2, col);
      px(c, x + 13, y + 6, 2, 2, col);
      px(c, x + 11, y + 8, 2, 2, col);
      px(c, x + 13, y + 10, 2, 2, col);
    }
  };

  A.iconExpand = function (c, x, y, on) {
    var col = 'rgba(232,220,192,0.9)';
    if (on) {
      px(c, x + 2, y, 6, 2, col); px(c, x, y + 2, 2, 6, col);
      px(c, x + 10, y, 6, 2, col); px(c, x + 14, y + 2, 2, 6, col);
      px(c, x + 2, y + 14, 6, 2, col); px(c, x, y + 8, 2, 6, col);
      px(c, x + 10, y + 14, 6, 2, col); px(c, x + 14, y + 8, 2, 6, col);
    } else {
      px(c, x, y, 6, 2, col); px(c, x, y, 2, 6, col);
      px(c, x + 12, y, 6, 2, col); px(c, x + 16, y, 2, 6, col);
      px(c, x, y + 14, 6, 2, col); px(c, x, y + 10, 2, 6, col);
      px(c, x + 12, y + 14, 6, 2, col); px(c, x + 16, y + 10, 2, 6, col);
    }
  };

  global.Art = A;
})(window);
