/* Tiny Web Audio synth: chip music and sound effects generated in code,
   so there are no audio files to load. All calls are safe if audio is
   unavailable (the game simply plays silently). */
(function (global) {
  'use strict';

  var AC = global.AudioContext || global.webkitAudioContext;

  var S = {
    ctx: null,
    master: null,
    musicGain: null,
    sfxGain: null,
    on: true,
    theme: 'title',
    timer: null,
    step: 0,
    started: false
  };

  var THEMES = {
    title: {
      tempo: 300,
      bass: [110, 0, 165, 0, 147, 0, 110, 0, 131, 0, 165, 0, 147, 0, 123, 0],
      arp: [440, 0, 523, 0, 659, 0, 523, 0, 587, 0, 523, 0, 440, 0, 392, 0],
      wave: 'triangle'
    },
    forest: {
      tempo: 320,
      bass: [98, 0, 0, 147, 0, 0, 131, 0, 110, 0, 0, 147, 0, 0, 123, 0],
      arp: [392, 440, 523, 0, 440, 392, 330, 0, 294, 330, 392, 0, 440, 392, 330, 0],
      wave: 'triangle'
    },
    village: {
      tempo: 300,
      bass: [130, 0, 196, 0, 174, 0, 130, 0, 146, 0, 196, 0, 174, 0, 146, 0],
      arp: [523, 0, 587, 659, 0, 587, 523, 0, 494, 0, 523, 587, 0, 523, 494, 0],
      wave: 'sine'
    },
    house: {
      tempo: 340,
      bass: [87, 0, 131, 0, 116, 0, 87, 0, 98, 0, 131, 0, 110, 0, 98, 0],
      arp: [349, 0, 440, 0, 523, 0, 440, 0, 392, 0, 494, 0, 440, 0, 349, 0],
      wave: 'triangle'
    },
    hollow: {
      tempo: 360,
      bass: [73, 0, 0, 0, 78, 0, 0, 0, 65, 0, 0, 0, 70, 0, 0, 0],
      arp: [0, 0, 233, 0, 0, 0, 247, 0, 0, 0, 220, 0, 0, 0, 208, 0],
      wave: 'sawtooth'
    },
    boss1: {
      tempo: 132,
      bass: [55, 0, 55, 82, 0, 55, 73, 0, 55, 0, 55, 82, 0, 98, 82, 73],
      arp: [220, 0, 261, 220, 329, 0, 261, 220, 196, 0, 233, 196, 293, 0, 233, 196],
      lead: [0, 0, 440, 0, 0, 0, 392, 0, 0, 0, 349, 0, 0, 0, 330, 0],
      wave: 'square'
    },
    boss2: {
      tempo: 118,
      bass: [49, 49, 0, 49, 52, 0, 49, 0, 46, 46, 0, 46, 44, 0, 46, 0],
      arp: [196, 0, 233, 0, 196, 0, 175, 0, 185, 0, 220, 0, 185, 0, 165, 0],
      lead: [392, 0, 0, 370, 0, 0, 349, 0, 330, 0, 0, 311, 0, 0, 294, 0],
      wave: 'sawtooth'
    },
    boss3: {
      tempo: 250,
      bass: [131, 0, 0, 0, 98, 0, 0, 0, 110, 0, 0, 0, 123, 0, 0, 0],
      arp: [1046, 0, 988, 0, 880, 0, 784, 0, 880, 0, 988, 0, 1046, 0, 1174, 0],
      lead: [0, 0, 659, 0, 0, 0, 587, 0, 0, 0, 523, 0, 0, 0, 494, 0],
      wave: 'sine'
    },
    ending: {
      tempo: 300,
      bass: [131, 0, 196, 0, 175, 0, 131, 0, 147, 0, 220, 0, 196, 0, 147, 0],
      arp: [523, 587, 659, 784, 659, 587, 523, 0, 494, 523, 587, 659, 587, 523, 494, 0],
      wave: 'sine'
    }
  };

  function now() {
    return S.ctx ? S.ctx.currentTime : 0;
  }

  S.init = function () {
    if (S.ctx || !AC) return;
    try {
      S.ctx = new AC();
      S.master = S.ctx.createGain();
      S.master.gain.value = 0.9;
      S.master.connect(S.ctx.destination);
      S.musicGain = S.ctx.createGain();
      S.musicGain.gain.value = 0.16;
      S.musicGain.connect(S.master);
      S.sfxGain = S.ctx.createGain();
      S.sfxGain.gain.value = 0.35;
      S.sfxGain.connect(S.master);
    } catch (e) {
      S.ctx = null;
    }
  };

  S.resume = function () {
    if (!S.ctx) S.init();
    if (S.ctx && S.ctx.state === 'suspended' && S.ctx.resume) S.ctx.resume();
  };

  function tone(freq, dur, type, gain, when, target) {
    if (!S.ctx || !freq) return;
    var t0 = when || now();
    var osc = S.ctx.createOscillator();
    var g = S.ctx.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.2, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(target || S.sfxGain);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, gain, when) {
    if (!S.ctx) return;
    var t0 = when || now();
    var len = Math.max(1, Math.floor(S.ctx.sampleRate * dur));
    var buf = S.ctx.createBuffer(1, len, S.ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = S.ctx.createBufferSource();
    var g = S.ctx.createGain();
    g.gain.value = gain || 0.2;
    src.buffer = buf;
    src.connect(g);
    g.connect(S.sfxGain);
    src.start(t0);
  }

  S.blip = function () {
    if (!S.ctx || !S.on) return;
    tone(620 + Math.random() * 90, 0.045, 'square', 0.07);
  };

  S.select = function () {
    if (!S.ctx || !S.on) return;
    tone(760, 0.07, 'square', 0.09);
  };

  S.confirm = function () {
    if (!S.ctx || !S.on) return;
    tone(560, 0.07, 'square', 0.09);
    tone(840, 0.09, 'square', 0.08, now() + 0.06);
  };

  S.page = function () {
    if (!S.ctx || !S.on) return;
    tone(330, 0.06, 'triangle', 0.06);
  };

  S.ask = function () {
    if (!S.ctx || !S.on) return;
    var t = now();
    tone(523, 0.16, 'triangle', 0.14, t);
    tone(659, 0.16, 'triangle', 0.13, t + 0.09);
    tone(784, 0.28, 'triangle', 0.12, t + 0.18);
    tone(1046, 0.3, 'sine', 0.08, t + 0.26);
  };

  S.strike = function () {
    if (!S.ctx || !S.on) return;
    noise(0.22, 0.3);
    tone(140, 0.3, 'sawtooth', 0.2);
    tone(90, 0.4, 'sawtooth', 0.16, now() + 0.05);
  };

  S.pickup = function () {
    if (!S.ctx || !S.on) return;
    tone(880, 0.09, 'square', 0.1);
    tone(1174, 0.14, 'square', 0.09, now() + 0.07);
  };

  S.chime = function () {
    if (!S.ctx || !S.on) return;
    var t = now();
    tone(392, 0.5, 'sine', 0.12, t);
    tone(523, 0.5, 'sine', 0.1, t + 0.12);
    tone(659, 0.9, 'sine', 0.09, t + 0.24);
  };

  S.door = function () {
    if (!S.ctx || !S.on) return;
    tone(180, 0.18, 'square', 0.1);
    tone(120, 0.22, 'square', 0.08, now() + 0.12);
  };

  S.save = function () {
    if (!S.ctx || !S.on) return;
    var t = now();
    tone(523, 0.1, 'square', 0.1, t);
    tone(659, 0.1, 'square', 0.1, t + 0.09);
    tone(784, 0.18, 'square', 0.1, t + 0.18);
  };

  S.error = function () {
    if (!S.ctx || !S.on) return;
    tone(200, 0.16, 'square', 0.12);
    tone(150, 0.2, 'square', 0.1, now() + 0.1);
  };

  S.hit = function () {
    if (!S.ctx || !S.on) return;
    noise(0.16, 0.26);
    tone(150, 0.22, 'sawtooth', 0.17);
    tone(96, 0.26, 'square', 0.12, now() + 0.03);
  };

  S.mote = function () {
    if (!S.ctx || !S.on) return;
    tone(1046, 0.07, 'sine', 0.1);
    tone(1318, 0.11, 'sine', 0.08, now() + 0.05);
  };

  S.boom = function () {
    if (!S.ctx || !S.on) return;
    noise(0.45, 0.3);
    tone(58, 0.55, 'sawtooth', 0.22);
    tone(41, 0.7, 'sine', 0.18, now() + 0.05);
  };

  S.bossHit = function () {
    if (!S.ctx || !S.on) return;
    tone(300, 0.1, 'square', 0.12);
    tone(210, 0.16, 'square', 0.1, now() + 0.05);
  };

  function tick() {
    if (!S.ctx || !S.on) return;
    var th = THEMES[S.theme] || THEMES.title;
    var i = S.step % th.bass.length;
    var t = now() + 0.02;
    if (th.bass[i]) tone(th.bass[i], 0.3, 'triangle', 0.15, t, S.musicGain);
    if (th.arp[i]) tone(th.arp[i], 0.16, th.wave, 0.09, t, S.musicGain);
    if (th.lead && th.lead[i]) tone(th.lead[i], 0.34, 'triangle', 0.07, t, S.musicGain);
    S.step++;
  }

  S.setTheme = function (name) {
    S.theme = THEMES[name] ? name : 'title';
    if (S.timer) {
      global.clearInterval(S.timer);
      S.timer = null;
    }
    S.step = 0;
    S.timer = global.setInterval(tick, THEMES[S.theme].tempo);
  };

  S.stopMusic = function () {
    if (S.timer) {
      global.clearInterval(S.timer);
      S.timer = null;
    }
  };

  S.toggle = function () {
    S.on = !S.on;
    if (S.on) {
      S.resume();
      if (S.ctx && S.master) S.master.gain.value = 0.9;
      S.setTheme(S.theme);
    } else if (S.ctx && S.master) {
      S.master.gain.value = 0;
    }
    return S.on;
  };

  /* ---------------- spoken voices ---------------- */
  var synth = global.speechSynthesis || null;
  var VOICES = [];
  S.voiceOn = true;

  var PROFILES = {
    'NARRATOR': { pitch: 0.95, rate: 0.92, idx: 1 },
    'MOTH': { pitch: 1.6, rate: 1.04, idx: 2 },
    'COAT': { pitch: 0.62, rate: 0.88, idx: 0 },
    'WREN': { pitch: 1.4, rate: 1.06, idx: 2 },
    'KETTLE': { pitch: 1.25, rate: 1.18, idx: 1 },
    'WARDEN': { pitch: 0.98, rate: 0.9, idx: 0 },
    'KING': { pitch: 0.3, rate: 0.72, idx: 0 },
    'EDWIN': { pitch: 1.62, rate: 0.9, idx: 2 },
    'HOLLOW': { pitch: 0.3, rate: 0.72, idx: 0 },
    'JUNE': { pitch: 1.72, rate: 0.94, idx: 2 },
    'CHILD': { pitch: 1.65, rate: 0.95, idx: 2 },
    'GRANDMOTHER': { pitch: 1.08, rate: 0.95, idx: 1 },
    'HORSE': { pitch: 1.3, rate: 1.0, idx: 1 },
    'OLIVER': { pitch: 1.3, rate: 1.0, idx: 1 }
  };

  function loadVoices() {
    if (!synth || !synth.getVoices) return;
    try { VOICES = synth.getVoices() || []; } catch (e) { VOICES = []; }
  }
  if (synth && synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);

  function pickVoice(p) {
    if (!VOICES.length) loadVoices();
    if (!VOICES.length) return null;
    var en = [], i;
    for (i = 0; i < VOICES.length; i++) {
      if (String(VOICES[i].lang || '').toLowerCase().indexOf('en') === 0) en.push(VOICES[i]);
    }
    if (!en.length) en = VOICES;
    var idx = (p && p.idx) || 0;
    return en[idx % en.length];
  }

  S.say = function (who, text) {
    if (!synth || !S.voiceOn || !text) return;
    var say = String(text).toLowerCase().replace(/[\u2665\u2022]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!say) return;
    try { synth.cancel(); } catch (e) { /* ignore */ }
    if (!global.SpeechSynthesisUtterance) return;
    var p = PROFILES[who] || { pitch: 1, rate: 1 };
    var u = new global.SpeechSynthesisUtterance(say);
    u.pitch = p.pitch;
    u.rate = p.rate;
    u.volume = 1;
    u.lang = 'en-US';
    var v = pickVoice(p);
    if (v) u.voice = v;
    try { synth.speak(u); } catch (e2) { /* ignore */ }
  };

  S.stopVoice = function () {
    if (!synth) return;
    try { synth.cancel(); } catch (e) { /* ignore */ }
  };

  S.toggleVoice = function () {
    S.voiceOn = !S.voiceOn;
    if (!S.voiceOn) S.stopVoice();
    return S.voiceOn;
  };

  global.Sound = S;
})(window);
