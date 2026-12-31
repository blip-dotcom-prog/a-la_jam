/* The Mingus jam's band, for Maestro's page (index.html#mingus). The piece and its rules are in song.mjs; this file only plays it.
   It is the player from the song's own test page (mingus/song/index.html, the one Henry heard: "Actually, it sounds pretty good"),
   with three changes so it can sit in the Maestro page: each player has a seat in the stereo picture and a gain of its own (so a held
   player can be heard alone), the tempo can be nudged, and the sound leaves through a node the page gives it (so the jar keeps it).
   Nothing is fetched but this folder's own files. */
import { BPM, SWING, PLAYERS, SECTIONS, TOTAL_BARS, plan, arcAt, whereIs, validate, harmonyAt } from './song.mjs';
export { BPM, SWING, PLAYERS, SECTIONS, TOTAL_BARS, plan, arcAt, whereIs, validate, harmonyAt };

// ---------------------------------------------------------------- the mix: change it here (the song page's figures)
/* (Henry, Dec 30, 21:24: "The sax could use a little more presence, but you can kind of make up for it in volume") the sax is a step louder, with a lift around 2.4 kHz where a horn speaks, and less taken off its top */
export const MIX = { bass: 1.25, piano: 0.5, sax: 2.05, perc: 0.42, room: { bass: 0.02, piano: 0.10, sax: 0.16, perc: 0.05 }, out: 0.9 };
export const BEAT = 60 / BPM;
export const AHEAD = 0.18;                                                  // a bar is read this long before its bar line; a change made later waits for the next
const BEHIND = { bass: 0.004, piano: 0.012, sax: 0.022, perc: 0.002 };      // seconds behind the beat: the bass leads, the horn lies back
const LATE = 0.03;                                                          // the "<" mark
const PC = { ride: ['pc_ride'], hat: ['pc_hat', e => e.k === 'foot'], hst: ['pc_hat', e => e.k === 'stick'], rim: ['pc_rim'], shk: ['pc_shk'], bh: ['pc_bng', e => e.p === 'hi'], bl: ['pc_bng', e => e.p === 'lo'], wb: ['pc_wb'] };
const PC_GAIN = { ride: 0.5, hat: 0.34, hst: 0.34, rim: 0.5, shk: 0.42, bh: 0.62, bl: 0.62, wb: 0.42 };

// ---------------------------------------------------------------- the sounds (2.3 MB: asked for only when this face is open)
let SAMPLES = null, ready = null;
export function load(ctx) {                 // fetch and decode the instruments, once
  if (!ready) ready = (async () => {
    SAMPLES = (await import('./mingus_samples.mjs')).SAMPLES; const jobs = [];
    for (const k in SAMPLES) for (const e of SAMPLES[k]) {
      const bin = atob(e.b), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); e.b = null;
      jobs.push(new Promise((ok, no) => ctx.decodeAudioData(u.buffer, ok, no)).then(buf => {
        e.buf = buf;
        /* some phones put a little silence in front of every sound they decode: it is found here and skipped when the note is played */
        const d = buf.getChannelData(0), n = Math.min(d.length, Math.round(0.36 * buf.sampleRate)); let pk = 0;
        for (let i = 0; i < n; i++) { const a = Math.abs(d[i]); if (a > pk) pk = a; }
        let i = 0; while (i < n && Math.abs(d[i]) <= 0.1 * pk) i++;
        e.late = i / buf.sampleRate - (e.on || 0);
      }));
    }
    await Promise.all(jobs);
    const all = []; for (const k in SAMPLES) for (const e of SAMPLES[k]) all.push(e.late); all.sort((a, b) => a - b);
    let d = Math.min(0.08, Math.max(0, all[all.length >> 1])); if (d < 0.0015) d = 0; for (const k in SAMPLES) for (const e of SAMPLES[k]) e.d = d;
  })();
  ready.catch(() => { ready = null; });
  return ready;
}
const nearest = (set, m) => set.reduce((a, e) => Math.abs(e.m - m) < Math.abs(a.m - m) ? e : a);
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 - 0.5; }; }
function roomIR(ctx) {     // a small dry club: short, dark, the same every time
  const sr = ctx.sampleRate, n = Math.round(1.1 * sr), b = ctx.createBuffer(2, n, sr), pre = Math.round(0.012 * sr);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c), r = rnd(11 + c); let lp = 0; for (let i = pre; i < n; i++) { const t = (i - pre) / sr; lp += 0.22 * (r() * 2 - lp); d[i] = lp * Math.exp(-t / 0.22) * 0.9; } }
  return b;
}
/* the band, in the page's sound: makeBand(ctx, dest, { voices })
   -> { seat: { bass: { lead, pan }, … }, fade, send, … }
   seat[p].lead is that player's own gain (1 as written; the page turns it down while someone else is held), seat[p].pan its place left to right.
   fade is the whole band's way out (the page closes it for a stop); send is what feeds the room (closed with it, so the room rings out and no more). */
export function makeBand(ctx, dest, opt = {}) {
  /* the way out, as on the song's page: everything meets here, is held by a compressor, then by a fast one that catches the peaks, and last by a
     soft ceiling that cannot pass 0.89, so nothing clips whatever the four are doing */
  const sum = ctx.createGain(), comp = ctx.createDynamicsCompressor(), lim = ctx.createDynamicsCompressor(), trim = ctx.createGain(), ceil = ctx.createWaveShaper(), fade = ctx.createGain();
  comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = 0.012; comp.release.value = 0.22;
  lim.threshold.value = -8; lim.knee.value = 2; lim.ratio.value = 16; lim.attack.value = 0.002; lim.release.value = 0.09;
  const cv = new Float32Array(4097); for (let i = 0; i < 4097; i++) { const x = (i - 2048) / 2048 * 2, a = Math.abs(x); cv[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.29 * Math.tanh((a - 0.6) / 0.29)); }
  ceil.curve = cv; ceil.oversample = '2x'; const pre = ctx.createGain(); pre.gain.value = 0.5;      // the shaper reads -1..1 as -2..2: halve on the way in
  trim.gain.value = MIX.out; sum.connect(comp); comp.connect(lim); lim.connect(trim); trim.connect(pre); pre.connect(ceil); ceil.connect(fade); fade.gain.value = 0; fade.connect(dest);
  const room = ctx.createConvolver(), roomOut = ctx.createGain(), send = ctx.createGain(); room.buffer = roomIR(ctx); send.connect(room); room.connect(roomOut); roomOut.connect(sum);
  /* on the song's page every player was in the middle, the same in both ears. A seat to one side shares a player between the ears (0.71 each in the middle),
     so the dry sound is brought back up by that much: what reaches the compressor is as loud as it was when the song was balanced */
  const bus = {}, seat = {}, dry = ctx.createGain(); dry.gain.value = ctx.createStereoPanner ? Math.SQRT2 : 1; dry.connect(sum);
  for (const k of PLAYERS) {
    const g = ctx.createGain(), lead = ctx.createGain(), s = ctx.createGain(); g.gain.value = MIX[k]; s.gain.value = MIX.room[k]; g.connect(lead); lead.connect(s); s.connect(send);
    let pan = null; if (ctx.createStereoPanner) { pan = ctx.createStereoPanner(); lead.connect(pan); pan.connect(dry); } else lead.connect(dry);
    bus[k] = { out: g, in: g }; seat[k] = { lead, pan };
  }
  const bhp = ctx.createBiquadFilter(); bhp.type = 'highpass'; bhp.frequency.value = 32; bhp.connect(bus.bass.out); bus.bass.in = bhp;
  const sx = ctx.createBiquadFilter(); sx.type = 'highshelf'; sx.frequency.value = 5000; sx.gain.value = -1.5; const sxp = ctx.createBiquadFilter(); sxp.type = 'peaking'; sxp.frequency.value = 2400; sxp.Q.value = 0.9; sxp.gain.value = 4; sx.connect(sxp); sxp.connect(bus.sax.out); bus.sax.in = sx;
  const php = ctx.createBiquadFilter(); php.type = 'highpass'; php.frequency.value = 90; php.connect(bus.perc.out); bus.perc.in = php;
  return { ctx, bus, seat, sum, fade, send, human: !opt.tight, voices: opt.voices || null, q: opt.q || null, taken: {}, saxEnd: null };
}
/* one note. A plucked or struck note is let ring and then damped; a sax note has its own slow start, is held round its loop, and is let go. */
function note(B, inst, m, t, dur, vel, o = {}) {
  const ctx = B.ctx, H = B.human, r = H ? Math.random : () => 0.5;
  if (inst === 'perc') {
    /* one stroke. Never the same recording twice running, never quite the same loudness (14% either way), never quite on the dot (4 ms either way) */
    const def = PC[m], set = def && SAMPLES[def[0]]; if (!set) return t;                                   // a sound that is not in the pack is skipped
    let pool = set.map((e, i) => i).filter(i => !def[1] || def[1](set[i])); if (!pool.length) return t;
    const fresh = pool.filter(i => i !== B.taken[def[0]] && i !== B.taken[m]); if (fresh.length) pool = fresh;
    const i = H ? pool[Math.floor(Math.random() * pool.length)] : pool[0]; B.taken[def[0]] = B.taken[m] = i;
    const e = set[i], src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = e.buf; src.playbackRate.value = H && m !== 'ride' ? 1 + (r() - 0.5) * 0.012 : 1;
    g.gain.value = (e.g || 0.6) * PC_GAIN[m] * Math.pow(vel, 1.4) * (H ? 0.86 + r() * 0.28 : 1); t = Math.max(0, t + (H ? (r() - 0.5) * 0.008 : 0));
    src.connect(g); g.connect(B.bus.perc.in); src.start(t, e.d || 0);
    if (B.voices) { B.voices.add(src); src.onended = () => B.voices.delete(src); }
    return t;
  }
  const key = inst === 'bass' ? (vel < 0.55 ? 'bs_pa' : 'bs_ma') : inst === 'piano' ? 'pn' : (o.long ? 'sx_vib' : 'sx_nv');
  const e = nearest(SAMPLES[key], m), rate = Math.pow(2, (m - e.m) / 12), src = ctx.createBufferSource(), g = ctx.createGain();
  src.buffer = e.buf; let G = e.g * Math.pow(vel, 1.5) * (H ? 0.94 + r() * 0.12 : 1), off = e.d || 0;
  if (inst === 'sax') {
    /* the horn, played by a person: never on the dot, each note with a short breath in, some long notes reached from just below */
    if (H) t += 0.004 + r() * 0.016;
    if (o.slur) off += Math.min(e.at || 0, 0.05) * 0.8;                                 // a note joined to the one before is not tongued again
    const fin = o.slur ? 0.03 : 0.012 + r() * 0.012;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(G * (o.long ? 0.8 : 1), t + fin);
    if (o.long) { g.gain.linearRampToValueAtTime(G, t + Math.min(0.5, dur * 0.4)); g.gain.setValueAtTime(G, t + dur * 0.6); g.gain.linearRampToValueAtTime(G * 0.8, t + dur); }   // a long note swells a little and eases off
    else g.gain.setValueAtTime(G, t + Math.max(fin, dur));
    g.gain.setTargetAtTime(0, t + Math.max(fin, dur), 0.035);
    if (o.scoop) { const c = 35 + r() * 30, len = 0.09 + r() * 0.06; src.playbackRate.setValueAtTime(rate * Math.pow(2, -c / 1200), t); src.playbackRate.linearRampToValueAtTime(rate, t + len); }
    else src.playbackRate.value = rate * Math.pow(2, (H ? (r() - 0.5) * 6 : 0) / 1200);
    if (e.ls) { src.loop = true; src.loopStart = e.ls + (e.d || 0); src.loopEnd = e.le + (e.d || 0); }
    src.connect(g); g.connect(B.bus.sax.in); src.start(t, off); src.stop(t + dur + 0.3);
  } else {
    const rel = inst === 'bass' ? 0.05 : 0.09;
    src.playbackRate.value = rate; g.gain.setValueAtTime(G, t); g.gain.setValueAtTime(G, t + dur); g.gain.setTargetAtTime(0, t + dur, rel);
    src.connect(g); g.connect(B.bus[inst].in); src.start(t, off); src.stop(t + dur + rel * 7);
  }
  if (B.voices) { B.voices.add(src); src.onended = () => B.voices.delete(src); }
  return t;
}
/* where a place in the bar falls, in seconds from the bar line: the off-beat eighth is swung, a triplet is left even. beat: the length of a beat now */
/* (Henry, Dec 31: "a pocket expander and contractor… for Plum") the page's pocket slider moves the swing: loose is a deeper swing, tight is nearer to even */
let swingNow = SWING; export function setPocket(p) { swingNow = Math.min(0.74, Math.max(0.5, SWING + p * (p > 0 ? 0.1 : 0.12))); }
function at(p, tri, beat) { const b = Math.floor(p / 4 + 1e-6), f = p / 4 - b, S = swingNow; return (b + (tri ? f : f < 0.5 ? f * 2 * S : S + (f - 0.5) * 2 * (1 - S))) * beat; }

/* one bar of the piece, into the band B, its bar line at time t0, a beat lasting `beat` seconds.
   levels and solo decide what is played (the rules are in song.mjs). Returns the plan, so the page can show who has the tune. */
export function playBar(B, bar, t0, levels, solo, beat = BEAT) {
  const pl = plan(bar, levels, solo), H = B.human, r = H ? Math.random : () => 0.5;
  for (const e of pl.events) {
    const s = at(e.p, e.tri, beat), end = at(e.p + e.len + e.hold, e.tri && !e.hold, beat), inst = e.player; let dur = Math.max(0.03, end - s);
    let t = t0 + s + BEHIND[inst] + (e.late ? LATE : 0) + (H ? (r() - 0.5) * (inst === 'bass' ? 0.008 : inst === 'perc' ? 0 : 0.014) : 0);
    if (e.short) dur = Math.min(dur * 0.5, 0.16);
    if (B.q) B.q[inst].push(t);                                                                     // the page's drawing pulses with each note
    if (inst === 'perc') { for (const m of e.notes) note(B, inst, m, t, dur, e.vel); continue; }
    if (inst === 'sax') {
      const long = e.len + e.hold >= 6 && !e.short, abs = bar * 16 + e.p, prev = B.saxEnd;
      note(B, inst, e.notes[0], t, dur * (e.len >= 4 ? 0.97 : 0.9), e.vel, { long, scoop: e.scoop, slur: prev != null && Math.abs(abs - prev) < 0.01 && !long && !e.short });
      B.saxEnd = e.short ? -1 : abs + e.len + e.hold;
    } else if (inst === 'piano') {
      const many = e.notes.length;   // fingers never land quite together; a full chord is no louder than it should be
      e.notes.forEach((m, j) => note(B, inst, m, t + j * (0.004 + (H ? r() * 0.004 : 0)), dur, e.vel * (many > 1 ? Math.max(0.6, 0.86 - 0.05 * many) : 1)));
    } else note(B, inst, e.notes[0], t, dur * (e.len >= 4 ? 0.96 : 0.8), e.vel);
  }
  return pl;
}
