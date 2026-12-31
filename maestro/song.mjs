/* The Mingus jam: one piece for a small band that a listener leads.
   Working title "Plum Street Amen". Written for this page; no note of it is taken from any tune or record.
   Upright bass, piano, tenor sax, light percussion.

   TEMPO  86 beats a minute, swung eighths, 4/4.   KEY  F minor (the middle turns to A flat major, its gospel side).
   FORM   76 bars, about 3 minutes 32, then round again from the top (the tag falls back into the bass riff):

     riff       8   the bass alone, then a touch of percussion and piano     Fm7 | Bb9  (round and round)
     tune      12   the sax sings, the piano answers                         the chorus (below)
     middle     8   quiet: a hymn in A flat, piano and bass                  Ab | Db/Ab | Ab | Eb9sus | Dbmaj7 | Bbm7 | Gm7b5 | C7
     saxsolo   12   the sax solo, written out, with space                    the chorus
     pianosolo 12   the piano solo, the sax behind it                        the chorus
     stop       8   stop-time: the band hits, whoever is at 3 or 4 fills     Fm7 | Fm7 | Bb9 | Bb9 | Fm7 | Fm7 | Db9 | C7#9
     tune2     12   the tune again, bigger                                   the chorus
     tag        4   falls back to the riff                                   Fm7 Bb9 | Fm7 Bb9 | Dbmaj7 C7 | Fm6

   THE CHORUS (12 bars): a minor blues that turns to its gospel side in the middle and comes home with an amen (Bb9 to Fm):
     Fm7 | Bb9 | Fm7 | F7#9 | Bbm7 | Eb9 | Abmaj7 | Db9 | Gm7b5 | C7#9 | Fm7 Bb9 | Fm7 C7

   THE RIFF (bass, two bars): F held, up to C on the "and" of two, E flat, F, E flat; then the same shape from B flat (B flat, D, F) walking home D, C, A flat.

   NOTATION  one string per part, bars divided by "|". A bar is 16 sixteenths.
     f2:6          a note and its length in sixteenths (c4 is middle C; flats "bb3", sharps "c#4")
     r:4           a rest
     ab3+c4+eb4:4  notes struck together
     Fm7:4         a piano chord from VOICINGS below (names start with a capital); Fm7':4 the same an octave up
     :t  :T        a triplet eighth (three fill a beat), a triplet quarter
     %             the bar before, again
     marks after the length:  !  accent    ,  soft    .  short    ^  scoop up into it (sax)    <  a shade late    _8  let it ring 8 sixteenths past its place
     percussion uses names for notes: ride, hat (foot), hst (stick on the hat), rim, shk (shaker), bh, bl (bongo high, low), wb (woodblock)
   A part shorter than its section is played round and round to fill it. A part may be a list of strings: lines played together (two hands).

   STRENGTHS  every player has, in every section, parts 1 whisper, 2 in the pocket, 3 pushing, 4 shouting, and "solo". 0 is out.
   THE BAND LISTENS (the rules are in plan(), at the bottom):
     1. sax out or at 1, piano at 2 or more: the piano takes the tune ("lead") over its own part one step lighter. At 4 it plays the tune in octaves.
     2. piano out: the bass plays one step fuller.
     3. percussion out: a player at 2 keeps plain time (bass "walk", piano "time").
     4. bass out, piano at 2 or more: the piano adds its left hand ("roots").
     5. a player held as soloist plays "solo"; the others drop to 1 (those who were out stay out).
   Changes are read once a bar, so they land on the bar line.

   FOR ANOTHER PAGE  plan(bar, levels, solo) gives the notes of one bar; harmonyAt(bar, place) gives the chord there and a safe scale, so a person
   who takes a player's chair can be kept on right notes; arcAt(bar) is the band's own strengths; validate() checks every string. */

export const BPM = 86, SWING = 0.64;
export const PLAYERS = ['bass', 'piano', 'sax', 'perc'];
export const RANGE = { bass: [24, 57], piano: [33, 83], sax: [46, 82] };
export const PERC = ['ride', 'hat', 'hst', 'rim', 'shk', 'bh', 'bl', 'wb'];

/* piano chords, no roots (the bass has them); nothing below E flat 3, so the bass has the bottom to itself. "x" is the fuller one. */
export const VOICINGS = {
  Fm7: 'ab3+c4+eb4',   Fm7x: 'ab3+c4+eb4+g4',
  Bb9: 'ab3+c4+d4',    Bb9x: 'ab3+c4+d4+g4',
  F7: 'a3+eb4+ab4',    F7x: 'eb3+a3+eb4+ab4',
  Bbm7: 'ab3+db4+f4',  Bbm7x: 'ab3+c4+db4+f4',
  Eb9: 'g3+db4+f4',    Eb9x: 'g3+c4+db4+f4',
  Ab: 'g3+c4+eb4',     Abx: 'g3+bb3+c4+eb4',
  Db9: 'f3+b3+eb4',    Db9x: 'f3+b3+eb4+ab4',
  Go: 'f3+bb3+db4',    Gox: 'f3+bb3+db4+g4',
  C7: 'e3+bb3+eb4',    C7x: 'e3+bb3+eb4+ab4',
  DbM: 'f3+ab3+c4',    DbMx: 'f3+ab3+c4+eb4',
  DbA: 'ab3+db4+f4',
  Ebs: 'ab3+db4+f4',   Ebsx: 'ab3+db4+f4+bb4',
  Fm6: 'ab3+d4+g4',
};

// ---------------------------------------------------------------- reading the notation
const STEP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, NAMES = ['c', 'db', 'd', 'eb', 'e', 'f', 'gb', 'g', 'ab', 'a', 'bb', 'b'];
export function midi(name) {
  const m = /^([a-g])(b|#)?(-?\d)$/.exec(name); if (!m) return null;
  return STEP[m[1]] + (m[2] === 'b' ? -1 : m[2] === '#' ? 1 : 0) + 12 * (Number(m[3]) + 1);
}
export const noteName = m => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
/* the same line some semitones up or down (note names only; chords by name and percussion are left alone) */
export function shift(text, semis) { return text.replace(/(^|[\s+|])([a-g](?:b|#)?-?\d)(?=[:+])/g, (all, pre, n) => pre + noteName(midi(n) + semis)); }

/* one string -> a list of bars; each bar a list of { p: place in sixteenths, len, hold, notes: [midi or name], acc, soft, short, scoop, late, tri }.
   Throws with the bar number if a bar does not add up. */
export function parse(text, where = '') {
  const bars = []; let prev = null;
  text.split('|').forEach((raw, bi) => {
    const toks = raw.trim().split(/\s+/).filter(Boolean);
    if (toks.length === 1 && toks[0] === '%') { if (!prev) throw new Error(`${where} bar ${bi + 1}: % with nothing before it`); bars.push(prev); return; }
    const bar = []; let p = 0;
    for (const tok of toks) {
      const m = /^([^:]+):(\d+(?:\.\d+)?|t|T)([!,.^<]*)(?:_(\d+))?$/.exec(tok); if (!m) throw new Error(`${where} bar ${bi + 1}: cannot read "${tok}"`);
      const len = m[2] === 't' ? 4 / 3 : m[2] === 'T' ? 8 / 3 : Number(m[2]), tri = m[2] === 't' || m[2] === 'T';
      if (m[1] !== 'r') {
        const notes = [];
        for (let part of m[1].split('+')) {
          if (/^[A-Z]/.test(part)) {
            const up = part.endsWith("'"); if (up) part = part.slice(0, -1);
            const v = VOICINGS[part]; if (!v) throw new Error(`${where} bar ${bi + 1}: no chord called "${part}"`);
            for (const n of v.split('+')) notes.push(midi(n) + (up ? 12 : 0));
          } else if (PERC.includes(part)) notes.push(part);
          else { const n = midi(part); if (n == null) throw new Error(`${where} bar ${bi + 1}: no note called "${part}"`); notes.push(n); }
        }
        bar.push({ p, len, hold: Number(m[4] || 0), notes, tri, acc: m[3].includes('!'), soft: m[3].includes(','), short: m[3].includes('.'), scoop: m[3].includes('^'), late: m[3].includes('<') });
      }
      p += len;
    }
    if (Math.abs(p - 16) > 0.02) throw new Error(`${where} bar ${bi + 1}: adds up to ${Math.round(p * 100) / 100}, not 16 ("${raw.trim()}")`);
    bars.push(bar); prev = bar;
  });
  return bars;
}

// ================================================================ THE MUSIC
// ---------------------------------------------------------------- the riff (Fm7 | Bb9)
const RIFF = 'f2:6 c3:2 eb3:4 f3:2 eb3:2 | bb2:6 d3:2 f3:2 d3:2 c3:2 ab2:2';
const RIFF_TURN = 'f2:6 c3:2 eb3:4 f3:2 eb3:2 | bb2:6 d3:2 f3:2 d3:2 c3:1 b2:1 c3:2';       // the second time it leans on C to come round
const PERC_1 = 'r:4 hat:4, r:4 hat:4,';
const PERC_2 = 'ride:4 ride+hat:2 ride:2, ride:4 ride+hat:2 ride:2,';
const PERC_3 = 'ride:4 ride+hat:2 ride:2, ride:4 ride+hat+rim:2 ride:2, | ride:4 ride+hat:2 ride:2, ride:2 shk:2, ride+hat+rim:2 ride:2,';
const PERC_4 = 'ride:4! ride+hat:2 bh:2 ride:4 ride+hat+rim:2 bl:2 | ride:4 ride+hat:2 bh:1 bh:1 ride:2 bl:2 ride+hat+rim:2 wb:2';
const PERC_SOLO = `bh:2 r:2 bh+hat:2 bl:2 r:2 bh:1 bh:1 bl+hat:2 r:2 | bl:2 bh:2 hat+wb:2 r:2 bh:t bh:t bl:t hat+rim:4
  | bh:2 bh:2 bl+hat:2 bh:2 r:2 wb:2 wb+hat:2 bl:2 | bh:1 bh:1 bl:2 hat+bh:2 bl:2 rim:2 r:2 hat+rim:2 bl:2!`;
const SAX_RIFF = 'r:10 c5:2 eb5:2 c5:2 | d5:8^ r:8';                                          // the horn's answer, stacked on the bass riff
const P_RIFF_1 = 'r:10 Fm7:2, r:4 | r:16';

const riff = {
  bass: {
    1: 'f2:12 c3:4, | bb2:12 ab2:4,',
    2: RIFF + ' | ' + RIFF_TURN,
    3: `f1:4 f2:2 c3:2 eb3:4 f3:2 eb3:2 | bb1:4 bb2:2 d3:2 f3:2 d3:2 c3:2 ab2:2
      | f1:4 f2:2 c3:2 eb3:2 f3:2 ab3:2 f3:2 | bb1:4 bb2:2 d3:2 f3:2 d3:2 c3:1 b2:1 c3:2`,
    4: `f1:2! f2:2 ab2:2 c3:2 eb3:2 f3:2 ab3:2! f3:2 | bb1:2! bb2:2 d3:2 f3:2 ab3:2! f3:2 d3:2 ab2:2
      | f1:2! f2:2 ab2:2 c3:2 eb3:t f3:t ab3:t f3:2 eb3:2 | bb1:2! bb2:2 d3:2 f3:2 g3:2 f3:2 c3:1 b2:1 c3:2`,
    solo: 'r:2 c3:2 f3:2 ab3:6 g3:2 f3:2 | d3:6 f3:2 c3:4 bb2:4 | r:2 f3:2 ab3:2 a3:2 ab3:2 f3:2 eb3:2 c3:2 | d3:4 bb2:2 ab2:2 g2:2 f2:6',
    walk: 'f2:4 g2:4 ab2:4 a2:4 | bb2:4 d3:4 f3:4 c3:4',
  },
  piano: {
    1: P_RIFF_1,
    2: 'r:6 Fm7:2. r:8 | r:6 Bb9:2. r:2 Bb9:4 r:2',
    3: 'Fm7x:2. r:4 Fm7x:2. r:8 | r:2 Bb9x:4 Bb9x:2. r:2 f5:2 d5:2 c5:2',
    4: "Fm7x':2! r:2 Fm7x':2 r:4 Fm7x':2 r:2 Fm7x:2 | r:2 Bb9x':2 r:2 Bb9x':2 Bb9x':4! r:2 Bb9x:2",
    solo: ['r:4 ab5:2 f5:2 eb5:2 c5:2 eb5:4 | d5:6 c5:2 ab4:4 r:4 | r:2 c5:2 eb5:2 f5:2 ab5:t bb5:t ab5:t f5:4 | d5:2 f5:2 d5:2 c5:2 ab4:4 f4:4', P_RIFF_1],
    lead: SAX_RIFF,
    time: 'r:4 Fm7:2. r:6 Fm7:2. r:2 | r:4 Bb9:2. r:6 Bb9:2. r:2',
    roots: 'f2:8 c3:8 | bb2:8 f2:8',
  },
  sax: {
    1: 'r:16 | r:6 d5:10,',
    2: SAX_RIFF,
    3: 'r:4 ab4:2. c5:2. r:2 c5:2 eb5:2 c5:2 | d5:8^ r:2 c5:2 ab4:2 f4:2',
    4: 'r:2 c5:2 f5:2. f5:2. r:2 f5:2 ab5:2 f5:2 | g5:6^! f5:2 d5:2 c5:2 ab4:2 f4:2',
    solo: 'r:4 c5:6^ ab4:2 f4:2 ab4:2 | g4:2 f4:2 d4:8 r:4 | r:2 f4:2 ab4:2 bb4:2 b4:2 c5:2 eb5:2 f5:2 | d5:10^ c5:2 ab4:2 r:2',
  },
  perc: { 1: PERC_1, 2: PERC_2, 3: PERC_3, 4: PERC_4, solo: PERC_SOLO },
};

// ---------------------------------------------------------------- the chorus: what the rhythm players do under any chorus
//           Fm7 | Bb9 | Fm7 | F7#9 | Bbm7 | Eb9 | Abmaj7 | Db9 | Gm7b5 | C7#9 | Fm7 Bb9 | Fm7 C7
const CH_BASS = {
  1: 'f2:14 r:2 | bb1:14 r:2 | f2:14 r:2 | f2:8 a2:8 | bb1:14 r:2 | eb2:14 r:2 | ab1:14 r:2 | db2:14 r:2 | g1:14 r:2 | c2:14 r:2 | f2:8 bb1:8 | f2:8 c2:8',
  2: `f2:6 c3:2 eb3:4 f3:2 eb3:2 | bb2:6 d3:2 f3:2 d3:2 c3:2 ab2:2 | f2:6 c3:2 eb3:4 f3:2 eb3:2 | f2:6 a2:2 c3:4 eb3:2 a2:2
    | bb2:6 db3:2 f3:4 ab3:2 f3:2 | eb2:6 bb2:2 db3:2 bb2:2 g2:2 eb2:2 | ab2:6 c3:2 eb3:4 g3:2 eb3:2 | db3:6 f3:2 ab3:2 f3:2 eb3:2 b2:2
    | g2:6 bb2:2 db3:4 f3:2 db3:2 | c3:6 e3:2 bb2:2 ab2:2 g2:2 e2:2 | f2:6 c3:2 bb2:6 d3:2 | f2:6 ab2:2 c3:4 c2:4`,
  3: `f2:4 ab2:4 c3:4 b2:3 b2:1, | bb2:4 d3:4 f3:2 d3:2 gb3:4 | f3:4 eb3:4 c3:4 ab2:3 ab2:1, | f2:4 a2:4 c3:2 eb3:2 b2:4
    | bb2:4 db3:4 f3:4 ab3:3 f3:1, | g3:4 eb3:4 db3:2 bb2:2 a2:4 | ab2:4 c3:4 eb3:4 d3:3 d3:1, | db3:4 f3:4 b2:2 ab2:2 gb2:4
    | g2:4 bb2:4 f3:4 db3:3 db3:1, | c3:4 bb2:4 ab2:2 g2:2 e2:4 | f2:4 c3:4 bb2:4 d3:3 d3:1, | f3:4 ab2:4 c3:4 c2:2 e2:2`,
  4: `f2:4! c3:2 f3:2 ab3:4 f3:t eb3:t c3:t | bb2:4! d3:2 f3:2 ab3:2 f3:2 d3:2 gb3:2 | f3:4! eb3:2 c3:2 ab2:4 f2:2 ab2:2 | a2:4! c3:2 eb3:2 f3:4 eb3:t c3:t b2:t
    | bb2:4! db3:2 f3:2 ab3:4 f3:2 db3:2 | eb3:4! g3:2 eb3:2 db3:4 bb2:2 a2:2 | ab2:4! c3:2 eb3:2 g3:4 eb3:2 d3:2 | db3:4! f3:2 ab3:2 b2:4 ab2:t gb2:t ab2:t
    | g2:4! bb2:2 db3:2 f3:4 g3:2 db3:2 | c3:4! e3:2 g3:2 bb2:2 ab2:2 g2:2 e2:2 | f2:2! f2:2 c3:2 f3:2 bb2:2! bb2:2 d3:2 ab2:2 | f2:4! ab2:2 c3:2 c2:4 e2:2 c2:2`,
  /* the bass solo opens with the tune's own first phrase, two octaves down */
  solo: `r:4 c3:2 f3:2 ab3:6 g3:2 | f3:8 r:4 d3:2 c3:2 | ab2:2 c3:2 eb3:2 f3:2 ab3:4 f3:2 eb3:2 | c3:6 eb3:2 a2:4 r:4
    | r:2 f2:2 bb2:2 db3:2 f3:6 db3:2 | eb3:2 db3:2 bb2:2 g2:2 eb2:4 r:4 | r:4 eb3:2 ab3:2 g3:6 eb3:2 | f3:2 eb3:2 b2:2 ab2:2 db2:4 r:4
    | r:2 g2:2 bb2:2 db3:2 f3:4 g3:4 | e3:2 db3:2 c3:2 bb2:2 e2:4 c2:4 | f2:6 c3:2 bb2:6 d3:2 | f2:8 r:2 c3:2 b2:2 c3:2`,
  walk: `f2:4 ab2:4 c3:4 b2:4 | bb2:4 d3:4 f3:4 gb3:4 | f3:4 eb3:4 c3:4 ab2:4 | f2:4 a2:4 c3:4 b2:4
    | bb2:4 db3:4 f3:4 e3:4 | eb3:4 db3:4 bb2:4 a2:4 | ab2:4 c3:4 eb3:4 d3:4 | db3:4 f3:4 b2:4 ab2:4
    | g2:4 bb2:4 db3:4 b2:4 | c3:4 bb2:4 ab2:4 e2:4 | f2:4 c3:4 bb2:4 d3:4 | f3:4 c3:4 c2:4 e2:4`,
};
const CH_PIANO = {
  1: 'r:6 Fm7:2, r:8 | r:16 | r:14 Fm7:2, | r:8 F7:4, r:4 | r:6 Bbm7:2, r:8 | r:16 | Ab:6, r:10 | r:10 Db9:2, r:4 | r:6 Go:2, r:8 | r:8 C7:4, r:4 | Fm7:2, r:6 Bb9:2, r:6 | Fm7:4, r:12',
  /* 2 answers the horn: it speaks where the tune breathes (the second half of bars 2, 6, 10) */
  2: `Fm7:6 Fm7:2. r:8 | r:8 Bb9:2. r:2 Bb9:4 | Fm7:6 Fm7:2. r:8 | r:6 F7:6 r:4
    | Bbm7:6 Bbm7:2. r:8 | r:8 Eb9:2. r:2 Eb9:4 | Ab:6 Ab:2. r:8 | r:6 Db9:6 r:4
    | Go:6 Go:2. r:8 | r:8 C7:2. r:2 C7:4 | Fm7:6 r:2 Bb9:6 r:2 | Fm7:6 r:4 C7:4 r:2`,
  3: `Fm7x:4 r:2 Fm7x:2. r:4 Fm7x:2. r:2 | Bb9x:6 r:2 f5:2 d5:2 c5:2 ab4:2 | Fm7x:4 r:2 Fm7x:2. r:6 F7x:2 | r:4 F7x:4 r:2 F7x:2. r:4
    | Bbm7x:4 r:2 Bbm7x:2. r:4 Bbm7x:2. r:2 | Eb9x:6 r:2 bb4:2 db5:2 f5:2 g5:2 | Abx:4 r:2 Abx:2. r:4 Abx:2. r:2 | Db9x:6 r:2 eb5:2 b4:2 ab4:2 f4:2
    | Gox:4 r:2 Gox:2. r:4 Gox:2. r:2 | C7x:6 r:2 C7x:2. r:2 C7x:4! | Fm7x:6 Fm7x:2. Bb9x:6 Bb9x:2. | Fm7x:6 r:2 C7x:2. r:2 C7x:4`,
  4: `Fm7x':2! r:2 Fm7x':2 r:4 Fm7x':2 r:2 Fm7x:2 | r:2 Bb9x':2 r:2 Bb9x':2 Bb9x':4! r:2 Bb9x:2 | Fm7x':2! r:2 Fm7x':2 r:4 Fm7x':2 r:2 Fm7x:2 | r:2 F7x':2 r:2 F7x':2 F7x':4! r:2 F7x:2
    | Bbm7x':2! r:2 Bbm7x':2 r:4 Bbm7x':2 r:2 Bbm7x:2 | r:2 Eb9x':2 r:2 Eb9x':2 Eb9x':4! r:2 Eb9x:2 | Abx':2! r:2 Abx':2 r:4 Abx':2 r:2 Abx:2 | r:2 Db9x':2 r:2 Db9x':2 Db9x':4! r:2 Db9x:2
    | Gox':2! r:2 Gox':2 r:4 Gox':2 r:2 Gox:2 | r:2 C7x':2 r:2 C7x':2 C7x':4! r:2 C7x:2 | Fm7x':2! r:2 Fm7x':2 r:2 Bb9x':2! r:2 Bb9x':2 Bb9x:2 | Fm7x':2! r:2 Fm7x':2 r:2 C7x':2 r:2 C7x':4!`,
  time: `r:4 Fm7:2. r:6 Fm7:2. r:2 | r:4 Bb9:2. r:6 Bb9:2. r:2 | r:4 Fm7:2. r:6 Fm7:2. r:2 | r:4 F7:2. r:6 F7:2. r:2
    | r:4 Bbm7:2. r:6 Bbm7:2. r:2 | r:4 Eb9:2. r:6 Eb9:2. r:2 | r:4 Ab:2. r:6 Ab:2. r:2 | r:4 Db9:2. r:6 Db9:2. r:2
    | r:4 Go:2. r:6 Go:2. r:2 | r:4 C7:2. r:6 C7:2. r:2 | r:4 Fm7:2. r:6 Bb9:2. r:2 | r:4 Fm7:2. r:6 C7:2. r:2`,
  roots: 'f2:8 c3:8 | bb2:8 f2:8 | f2:8 c3:8 | f2:8 a2:8 | bb2:8 f2:8 | eb2:8 bb2:8 | ab2:8 eb2:8 | db3:8 ab2:8 | g2:8 db3:8 | c3:8 g2:8 | f2:8 bb2:8 | f2:8 c3:8',
};
const CH_PERC = { 1: PERC_1, 2: PERC_2, 3: PERC_3, 4: PERC_4, solo: PERC_SOLO };

// ---------------------------------------------------------------- the tune (sax; the piano has it when the sax is out)
const TUNE = {
  1: 'r:8 ab4:8, | f4:8, r:8 | r:16 | c5:8, a4:4, r:4 | r:8 c5:8, | g4:8, r:8 | r:8 c5:8, | f4:8, r:8 | r:8 db5:8, | r:4 e4:8, r:4 | r:8 c5:8, | f4:8, r:8',
  2: `r:4 c4:2 f4:2 ab4:6^ g4:2 | f4:8 r:8 | r:4 c4:2 f4:2 ab4:4 bb4:2 c5:2 | c5:6^ ab4:2 a4:4 r:4
    | r:2 f4:2 bb4:2 db5:2 c5:6 bb4:2 | ab4:2 f4:2 g4:8 r:4 | r:4 eb4:2 ab4:2 c5:6^ bb4:2 | ab4:4 f4:2 eb4:2 f4:4 r:4
    | r:2 g4:2 bb4:2 db5:2 f5:6! eb5:2 | db5:2 c5:2 bb4:2 g4:2 e4:4 r:4 | r:2 c4:2 f4:2 ab4:2 c5:4 bb4:2 ab4:2 | f4:8 r:8`,
  3: `r:2 c4:2 eb4:2 f4:2 ab4:6^! g4:2 | f4:6 eb4:2 f4:2 ab4:2 f4:4 | r:2 c4:2 eb4:2 f4:2 ab4:4 bb4:2 c5:2 | c5:4^ eb5:2 c5:2 ab4:2 a4:4 r:2
    | r:2 f4:2 bb4:2 db5:2 c5:4 bb4:2 db5:2 | c5:2 bb4:2 g4:6 f4:2 g4:2 bb4:2 | r:2 eb4:2 g4:2 ab4:2 c5:6^ bb4:2 | ab4:2 f4:2 eb4:2 f4:2 ab4:2 b4:2 ab4:2 f4:2
    | r:2 g4:2 bb4:2 db5:2 f5:6! eb5:2 | db5:2 c5:2 bb4:2 ab4:2 g4:2 e4:2 g4:2 bb4:2 | r:2 c4:2 f4:2 ab4:2 c5:4! bb4:2 ab4:2 | f4:6 r:2 c4:2 eb4:2 e4:2 g4:2`,
  4: `r:2 c5:2 f5:2 ab5:8^! g5:2 | f5:6! c5:2 eb5:2 f5:2 r:4 | r:2 c5:2 f5:2 ab5:4! bb5:2 ab5:2 f5:2 | c5:6^! eb5:2 c5:2 a4:4! r:2
    | f4:2 bb4:2 db5:2 f5:2 ab5:6! f5:2 | g5:2 f5:2 eb5:2 db5:2 bb4:4 g4:2 bb4:2 | r:2 ab4:2 c5:2 eb5:2 g5:6^! eb5:2 | f5:2 eb5:2 b4:2 ab4:2 f4:2 ab4:2 b4:2 eb5:2
    | f5:4! r:2 f5:2 f5:4! eb5:2 db5:2 | e5:2 db5:2 c5:2 bb4:2 g4:2 e4:2 g4:2 bb4:2 | c5:2 f5:2 ab5:6! f5:2 eb5:2 c5:2 | f5:8! r:2 c5:2 eb5:2 e5:2`,
};
// ---------------------------------------------------------------- the sax solo chorus
const SAX_SOLO = {
  1: 'r:8 c5:8 | r:16 | r:12 c5:4 | eb5:8^ r:8 | r:16 | r:8 db5:8 | c5:8 r:8 | r:8 b4:8 | g4:8 r:8 | r:16 | r:8 ab4:8 | f4:8 r:8',
  2: `r:8 c5:4^ ab4:2 f4:2 | g4:2 f4:2 d4:8 r:4 | r:6 f4:2 ab4:2 bb4:2 b4:2 c5:2 | eb5:8^ c5:2 a4:2 r:4
    | r:4 db5:2 c5:2 bb4:2 ab4:2 f4:4 | r:2 g4:2 bb4:2 db5:2 f5:8^ | eb5:6 c5:2 ab4:4 r:4 | r:4 f4:2 ab4:2 b4:6 ab4:2
    | g4:8 r:2 bb4:2 db5:2 bb4:2 | c5:2 ab4:2 g4:2 e4:2 r:8 | r:4 c4:2 eb4:2 f4:6^ ab4:2 | f4:8 r:8`,
  3: `r:2 c4:2 f4:2 ab4:2 c5:4^ ab4:2 f4:2 | g4:2 f4:2 d4:6 f4:2 ab4:2 d5:2 | c5:4 r:2 f4:2 ab4:2 bb4:2 b4:2 c5:2 | eb5:6^ c5:2 a4:2 c5:2 eb5:2 db5:2
    | c5:2 bb4:2 db5:2 c5:2 bb4:2 ab4:2 f4:4 | r:2 g4:2 bb4:2 db5:2 f5:6^! eb5:2 | eb5:4 c5:2 ab4:2 g4:2 ab4:2 c5:2 eb5:2 | f5:2 eb5:2 b4:2 ab4:2 b4:6 ab4:2
    | g4:6 r:2 g4:2 bb4:2 db5:2 f5:2 | e5:2 db5:2 c5:2 ab4:2 g4:2 e4:2 r:4 | r:2 c4:2 eb4:2 f4:2 ab4:2 c5:2 bb4:2 ab4:2 | f4:8 r:8`,
  4: `c5:2 f5:2 ab5:6^! f5:2 ab5:2! f5:2 | g5:2 f5:2 d5:4 r:2 d5:2 f5:2 ab5:2 | f5:2. f5:2. r:2 f5:2 ab5:2 bb5:2 ab5:2 f5:2 | eb5:6^! c5:2 a4:2 c5:2 eb5:2 g5:2
    | f5:4! db5:2 bb4:2 db5:2 f5:2 ab5:4! | g5:2 f5:2 db5:2 bb4:2 g4:2 bb4:2 db5:2 f5:2 | g5:8^! eb5:2 c5:2 ab4:2 c5:2 | eb5:2 f5:2 ab5:6! f5:2 eb5:2 b4:2
    | bb4:2 db5:2 f5:2 g5:2 bb5:6! g5:2 | ab5:2 e5:2 db5:2 c5:2 bb4:2 g4:2 e4:4 | r:2 c5:2 f5:2 ab5:4! f5:2 eb5:2 c5:2 | f5:8! r:8`,
};
// ---------------------------------------------------------------- the sax behind the piano solo: long soft notes, then a riff
const BACK_3 = `r:4 c4:2. eb4:2. r:2 f4:6 | r:4 d4:2. f4:2. r:2 ab4:6 | r:4 c4:2. eb4:2. r:2 f4:6 | r:4 eb4:2. f4:2. r:2 a4:6
  | r:4 db4:2. f4:2. r:2 ab4:6 | r:4 db4:2. f4:2. r:2 g4:6 | r:4 c4:2. eb4:2. r:2 g4:6 | r:4 b3:2. eb4:2. r:2 f4:6
  | r:4 db4:2. f4:2. r:2 g4:6 | r:4 e4:2. g4:2. r:2 bb4:6 | r:4 c4:2. eb4:2. r:2 d4:6 | c4:8 r:8`;
const SAX_BACK = {
  1: 'r:16 | r:16 | r:16 | r:16 | f4:16, | g4:12, r:4 | r:16 | r:16 | f4:16, | e4:12, r:4 | r:16 | r:16',
  2: 'eb4:12, r:4 | d4:12, r:4 | eb4:12, r:4 | eb4:12, r:4 | db4:12, r:4 | db4:8, c4:4, r:4 | c4:12, r:4 | eb4:12, r:4 | db4:12, r:4 | e4:12, r:4 | eb4:8, d4:8, | c4:8, r:8',
  3: BACK_3,
  4: shift(BACK_3, 12).replace(/:6/g, ':6!'),          // the same riff an octave up, leaning on the long note
};
// ---------------------------------------------------------------- the piano solo chorus (right hand; the left hand is added in the section)
const P_SOLO = {
  1: 'r:8 f5:8 | r:16 | r:8 ab5:2 f5:6 | r:16 | r:8 ab5:4 f5:4 | r:16 | r:8 bb5:6 ab5:2 | f5:4 r:12 | r:16 | r:8 c5:8 | r:8 f5:8 | r:16',
  2: `r:4 c5:2 eb5:2 f5:6 eb5:2 | d5:2 c5:2 ab4:8 r:4 | r:8 ab5:2 f5:2 eb5:2 c5:2 | eb5:6 db5:2 a4:4 r:4
    | r:2 bb4:2 db5:2 f5:2 ab5:4 f5:4 | g5:2 f5:2 db5:2 bb4:2 g4:4 r:4 | r:4 c5:t eb5:t g5:t bb5:6 ab5:2 | f5:2 eb5:2 b4:2 ab4:2 f4:4 r:4
    | r:6 db5:2 f5:2 g5:2 bb5:4 | ab5:2 e5:2 db5:2 bb4:2 c5:4 r:4 | r:2 f4:2 ab4:2 c5:2 f5:4 d5:2 c5:2 | ab4:2 f4:6 r:8`,
  3: `r:2 c5:2 eb5:2 f5:2 ab5:4 f5:2 eb5:2 | d5:2 c5:2 ab4:4 r:2 c5:2 d5:2 f5:2 | ab5:2 f5:2 eb5:2 c5:2 eb5:t f5:t ab5:t bb5:2 ab5:2 | eb5+a5:6 db5:2 a4:2 c5:2 eb5:2 db5:2
    | c5:2 bb4:2 db5:2 f5:2 ab5:4 f5:2 db5:2 | g5:2 f5:2 db5:2 bb4:2 g4:2 bb4:2 db5:2 f5:2 | eb5:2 c5:t eb5:t g5:t bb5:6 ab5:2 g5:2 | f5:2 eb5:2 b4:2 ab4:2 f4:2 ab4:2 b4:2 eb5:2
    | db5+f5:6 db5:2 f5:2 g5:2 bb5:4 | ab5:2 e5:2 db5:2 bb4:2 ab4:2 g4:2 e4:4 | f4:2 ab4:2 c5:2 f5:2 ab5:2 f5:2 d5:2 c5:2 | ab4:2 f4:6 r:8`,
  4: `f4+f5:4! ab4+ab5:4! f4+f5:2 eb4+eb5:2 c4+c5:4 | d4+d5:6! c4+c5:2 ab3+ab4:4 r:4 | f4+ab4+c5+f5:2! r:2 f4+ab4+c5+f5:2 r:2 ab4+c5+eb5+ab5:4! f4+ab4+c5+f5:4 | eb4+a4+eb5:6! eb4+a4+eb5:2. r:2 a4+eb5+a5:4! r:2
    | f4+f5:2 ab4+ab5:2 bb4+bb5:4! ab4+ab5:2 f4+f5:2 db4+db5:4 | g4+g5:6! f4+f5:2 db4+db5:4 bb3+bb4:4 | c5+eb5+g5:t c5+eb5+g5:t c5+eb5+g5:t c5+eb5+ab5:4! r:2 bb4+bb5:4! ab4+ab5:2 | f4+f5:2 eb4+eb5:2 b3+b4:4! ab3+ab4:2 f4+f5:2 r:4
    | g4+bb4+db5+g5:2! r:2 g4+bb4+db5+g5:2 r:2 bb4+db5+f5+bb5:6! g4+g5:2 | e4+ab4+bb4+e5:6! db4+db5:2 c4+c5:4! r:4 | f4+ab4+c5+f5:4! r:2 f4+ab4+c5+f5:2 f4+ab4+d5+f5:4! d4+d5:2 c4+c5:2 | ab3+ab4:2 f4+f5:6! r:8`,
};

const chorus = (sax, extra = {}) => ({
  bass: CH_BASS,
  piano: { ...CH_PIANO, solo: [P_SOLO[3], CH_PIANO[2]], ...extra },
  sax,
  perc: CH_PERC,
});
const tuneParts = chorus({ ...TUNE, solo: SAX_SOLO[3] }, { lead: TUNE[2] });
const saxSoloParts = chorus({ ...SAX_SOLO, solo: SAX_SOLO[3] }, { lead: P_SOLO[2] });            // pull the sax out of its solo and the piano takes it
const pianoSoloParts = chorus({ ...SAX_BACK, solo: SAX_SOLO[3] });
pianoSoloParts.piano = { ...pianoSoloParts.piano, 1: [P_SOLO[1]], 2: [P_SOLO[2], CH_PIANO[1]], 3: [P_SOLO[3], CH_PIANO[2]], 4: [P_SOLO[4], CH_PIANO[2]], time: undefined };

// ---------------------------------------------------------------- the middle: a hymn in A flat
//           Ab | Db/Ab | Ab | Eb9sus | Dbmaj7 | Bbm7 | Gm7b5 | C7
const HYMN = 'c5:6 bb4:2 ab4:6 r:2 | f4:2 ab4:2 bb4:8^ r:4 | c5:6 eb5:2 f5:4 eb5:4 | db5:2 c5:2 bb4:8 r:4 | ab4:2 c5:2 f5:6^ eb5:2 c5:4 | db5:6 c5:2 bb4:4 ab4:4 | g4:6 bb4:2 db5:6 c5:2 | bb4:4 g4:4 e4:4 r:4';
const P_MID_1 = 'Ab:12, r:4 | r:16 | Ab:12, r:4 | r:16 | DbM:12, r:4 | r:16 | Go:12, r:4 | C7:8, r:8';
const middle = {
  bass: {
    1: 'ab1:14 r:2 | ab1:14 r:2 | ab1:14 r:2 | eb2:14 r:2 | db2:14 r:2 | bb1:14 r:2 | g1:14 r:2 | c2:12 r:4',
    2: 'ab2:6 eb3:2 c3:8 | ab2:6 f3:2 db3:8 | ab2:6 eb3:2 c3:4 bb2:4 | eb2:6 bb2:2 db3:4 eb3:4 | db3:6 ab2:2 f2:8 | bb2:6 f2:2 db3:4 bb2:4 | g2:6 db3:2 bb2:8 | c3:6 g2:2 e2:4 c2:4',
    3: `ab2:4 c3:2 eb3:2 f3:4 eb3:2 c3:2 | ab2:4 db3:2 f3:2 ab3:4 f3:2 db3:2 | ab2:4 c3:2 eb3:2 g3:4 f3:2 eb3:2 | eb3:4 db3:2 bb2:2 ab2:4 g2:2 eb2:2
      | db3:4 f3:2 ab3:2 c3:4 ab2:2 f2:2 | bb2:4 db3:2 f3:2 ab3:4 f3:2 db3:2 | g2:4 bb2:2 db3:2 f3:4 db3:2 bb2:2 | c3:4 e3:2 g3:2 bb2:4 g2:2 e2:2`,
    4: `ab1:2! ab2:2 c3:2 eb3:2 f3:2 ab3:2 f3:2 eb3:2 | ab1:2! ab2:2 db3:2 f3:2 ab3:4 f3:t db3:t bb2:t | ab2:2! c3:2 eb3:2 g3:2 ab3:4! g3:2 eb3:2 | eb2:2! eb3:2 db3:2 bb2:2 ab2:2 g2:2 f2:2 eb2:2
      | db2:2! db3:2 f3:2 ab3:2 c3:2 ab2:2 f2:2 ab2:2 | bb1:2! bb2:2 db3:2 f3:2 ab3:4 f3:2 db3:2 | g1:2! g2:2 bb2:2 db3:2 f3:2 g3:2 f3:2 db3:2 | c2:2! c3:2 e3:2 g3:2 bb2:2 ab2:2 g2:2 e2:2`,
    solo: shift(HYMN, -24).replace(/\^/g, ''),                                                   // the bass sings the hymn itself
    walk: 'ab2:8 eb3:8 | ab2:8 db3:8 | ab2:8 c3:8 | eb2:8 bb2:8 | db3:8 ab2:8 | bb2:8 f2:8 | g2:8 db3:8 | c3:8 e2:8',
  },
  piano: {
    1: P_MID_1,
    2: 'Ab:8 Ab:6 r:2 | DbA:8 DbA:6 r:2 | Ab:8 Ab:6 r:2 | Ebs:8 Ebs:6 r:2 | DbM:8 DbM:6 r:2 | Bbm7:8 Bbm7:6 r:2 | Go:8 Go:6 r:2 | C7:8 C7:4 r:4',
    3: 'Abx:6 Abx:2 Abx:4 DbA:2 Abx:2 | DbA:6 DbA:2 DbA:4 Abx:2 DbA:2 | Abx:6 Abx:2 Abx:4 DbA:2 Abx:2 | Ebsx:6 Ebsx:2 Ebsx:8 | DbMx:6 DbMx:2 DbMx:8 | Bbm7x:6 Bbm7x:2 Bbm7x:8 | Gox:6 Gox:2 Gox:8 | C7x:6 C7x:2 C7x:4 C7x:4!',
    4: `Abx':4! Abx:2 Abx':2 Abx':4 DbA':2 Abx':2 | DbA':4! DbA:2 DbA':2 DbA':4 Abx':2 DbA':2 | Abx':4! Abx:2 Abx':2 Abx':4 DbA':2 Abx':2 | Ebsx':4! Ebsx:2 Ebsx':2 Ebsx':8
      | DbMx':4! DbMx:2 DbMx':2 DbMx':8 | Bbm7x':4! Bbm7x:2 Bbm7x':2 Bbm7x':8 | Gox':4! Gox:2 Gox':2 Gox':8 | C7x':4! C7x:2 C7x':2 C7x':4 C7x':4!`,
    solo: ['c5:2 eb5:2 ab5:6 f5:2 eb5:4 | f5:2 ab5:2 bb5:6 ab5:2 f5:4 | eb5:2 c5:2 eb5:2 f5:2 ab5:4 bb5:2 ab5:2 | f5:6 db5:2 bb4:4 r:4 | ab4:2 c5:2 f5:2 ab5:2 g5:4 f5:2 eb5:2 | db5:6 f5:2 bb4:4 ab4:4 | g4:2 bb4:2 db5:2 f5:2 g5:6 f5:2 | e5:2 db5:2 bb4:2 g4:2 e4:4 r:4', P_MID_1],
    lead: HYMN,
    time: 'Ab:4. Ab:4. Ab:4. Ab:4. | DbA:4. DbA:4. DbA:4. DbA:4. | Ab:4. Ab:4. Ab:4. Ab:4. | Ebs:4. Ebs:4. Ebs:4. Ebs:4. | DbM:4. DbM:4. DbM:4. DbM:4. | Bbm7:4. Bbm7:4. Bbm7:4. Bbm7:4. | Go:4. Go:4. Go:4. Go:4. | C7:4. C7:4. C7:4. C7:4.',
    roots: 'ab2:8 eb3:8 | ab2:8 db3:8 | ab2:8 eb3:8 | eb2:8 bb2:8 | db3:8 ab2:8 | bb2:8 f2:8 | g2:8 db3:8 | c3:8 g2:8',
  },
  sax: {
    1: 'eb4:16, | f4:12, r:4 | eb4:16, | f4:12, r:4 | f4:16, | f4:12, r:4 | g4:16, | e4:12, r:4',
    2: HYMN,
    3: 'c5:6 bb4:2 ab4:2 f4:2 ab4:4 | f4:2 ab4:2 bb4:6^ ab4:2 f4:2 ab4:2 | c5:4 ab4:2 c5:2 eb5:2 f5:4 eb5:2 | db5:2 c5:2 bb4:6 ab4:2 bb4:2 db5:2 | ab4:2 c5:2 f5:6^ eb5:2 c5:2 ab4:2 | db5:6 c5:2 bb4:2 ab4:2 f4:2 ab4:2 | g4:4 f4:2 g4:2 bb4:2 db5:4 c5:2 | bb4:2 ab4:2 g4:2 e4:2 g4:2 bb4:2 c5:4',
    4: 'eb5:2 ab5:6^! f5:2 eb5:2 c5:4 | f5:2 ab5:2 bb5:6! ab5:2 f5:4 | ab5:4! f5:2 eb5:2 c5:2 eb5:2 f5:2 ab5:2 | f5:6^ eb5:2 db5:2 bb4:2 db5:2 f5:2 | ab5:8^! f5:2 eb5:2 c5:2 ab4:2 | db5:2 f5:2 ab5:4! f5:2 db5:2 c5:2 bb4:2 | g4:2 bb4:2 db5:2 f5:2 g5:6! f5:2 | e5:2 db5:2 c5:2 bb4:2 g4:2 e4:2 g4:2 c5:2',
  },
  perc: {
    1: 'r:4 shk:4, r:4 shk:4,',
    2: 'shk:2, shk:2, shk:2 shk:2, shk:2, shk:2, shk+rim:2 shk:2,',
    3: 'ride:4, shk+hat:2 shk:2, ride:4, hat+rim:2 shk:2,',
    4: 'ride:4 ride+hat:2 ride:2, ride:4 ride+hat+rim:2 bh:1 bl:1',
    solo: PERC_SOLO,
  },
};
middle.sax.solo = middle.sax[3];

// ---------------------------------------------------------------- stop-time: the band hits, whoever is at 3 or 4 (or held) fills the gaps
//           Fm7 | Fm7 | Bb9 | Bb9 | Fm7 | Fm7 | Db9 | C7#9
const STOP_BASS_2 = 'f2:2.! r:4 f2:2. r:8 | f2:2.! r:14 | bb2:2.! r:4 bb2:2. r:8 | bb2:2.! r:14 | f2:2.! r:4 f2:2. r:8 | f2:2.! r:14 | db3:2.! r:4 db3:2. r:8 | c3:2.! r:6 c3:2. r:2 c2:4!';
const stop = {
  bass: {
    1: 'f2:2.! r:14 | r:16 | bb2:2.! r:14 | r:16 | f2:2.! r:14 | r:16 | db3:2.! r:14 | c3:2.! r:14',
    2: STOP_BASS_2,
    3: `f2:2.! r:4 f2:2. ab2:2 bb2:2 b2:2 c3:2 | f3:2.! r:2 eb3:2 c3:2 ab2:2 f2:2 ab2:2 c3:2 | bb2:2.! r:4 bb2:2. d3:2 f3:2 g3:2 ab3:2 | bb2:2.! r:2 ab3:2 f3:2 d3:2 c3:2 ab2:2 g2:2
      | f2:2.! r:4 f2:2. c3:2 eb3:2 f3:2 ab3:2 | f3:2.! r:2 ab3:2 f3:2 eb3:2 c3:2 b2:2 bb2:2 | db3:2.! r:4 db3:2. f3:2 ab3:2 b2:2 ab2:2 | c3:2.! r:2 e2:2 g2:2 c3:2. bb2:2 c2:4!`,
    4: `f2:2.! r:2 f2:1 ab2:1 bb2:1 b2:1 c3:2 eb3:2 f3:t ab3:t f3:t | f3:2.! r:2 ab3:2 f3:2 eb3:1 c3:1 ab2:1 f2:1 ab2:2 c3:2 | bb2:2.! r:2 bb2:1 d3:1 f3:1 g3:1 ab3:2! g3:2 f3:t d3:t bb2:t | bb2:2.! r:2 d3:2 f3:2 ab3:2! f3:2 d3:1 c3:1 ab2:1 g2:1
      | f2:2.! r:2 c3:t eb3:t f3:t ab3:4! f3:2 eb3:2 | f3:2.! r:2 a3:2 ab3:2 f3:2 eb3:2 c3:1 b2:1 bb2:1 ab2:1 | db3:2.! r:2 db3:1 f3:1 ab3:1 f3:1 b2:2 ab2:2 f2:t ab2:t b2:t | c3:2.! r:2 e2:1 g2:1 bb2:1 c3:1 e3:2 c3:2. bb2:2 c2:2!`,
  },
  piano: {
    1: 'Fm7:2.! r:14 | r:16 | Bb9:2.! r:14 | r:16 | Fm7:2.! r:14 | r:16 | Db9:2.! r:14 | C7:2.! r:14',
    2: 'Fm7x:2.! r:4 Fm7x:2. r:8 | Fm7x:2.! r:14 | Bb9x:2.! r:4 Bb9x:2. r:8 | Bb9x:2.! r:14 | Fm7x:2.! r:4 Fm7x:2. r:8 | Fm7x:2.! r:14 | Db9x:2.! r:4 Db9x:2. r:8 | C7x:2.! r:6 C7x:2. r:2 C7x:4!',
    3: `Fm7x:2.! r:4 Fm7x:2. r:2 c5:2 eb5:2 f5:2 | Fm7x:2.! r:2 ab5:2 f5:2 eb5:2 c5:2 ab4:2 f4:2 | Bb9x:2.! r:4 Bb9x:2. r:2 d5:2 f5:2 g5:2 | Bb9x:2.! r:2 ab5:2 g5:2 f5:2 d5:2 c5:2 ab4:2
      | Fm7x:2.! r:4 Fm7x:2. r:2 f5:2 ab5:2 bb5:2 | Fm7x:2.! r:2 bb5:2 ab5:2 f5:2 eb5:2 c5:2 eb5:2 | Db9x:2.! r:4 Db9x:2. r:2 f5:2 eb5:2 b4:2 | C7x:2.! r:2 e5:2 db5:2 C7x:2. r:2 C7x:4!`,
    4: `Fm7x':2.! r:2 c5:1 eb5:1 f5:1 ab5:1 Fm7x':2. r:2 f5:t eb5:t c5:t | Fm7x':2.! r:2 ab5:2 f5:2 eb5:1 c5:1 ab4:1 f4:1 ab4:2 c5:2 | Bb9x':2.! r:2 d5:1 f5:1 g5:1 ab5:1 Bb9x':2. r:2 g5:t f5:t d5:t | Bb9x':2.! r:2 ab5:2 g5:2 f5:1 d5:1 c5:1 ab4:1 c5:2 d5:2
      | Fm7x':2.! r:2 f5:t ab5:t bb5:t Fm7x':4! ab5:2 f5:2 | Fm7x':2.! r:2 bb5:2 ab5:2 f5:2 eb5:2 c5:1 b4:1 bb4:1 ab4:1 | Db9x':2.! r:2 f5:1 ab5:1 b5:1 ab5:1 Db9x':2. r:2 eb5:t b4:t ab4:t | C7x':2.! r:2 e5:1 g5:1 bb5:1 g5:1 e5:2 C7x':2. r:2 C7x':2!`,
    roots: STOP_BASS_2,
  },
  sax: {
    1: 'f4:2.! r:14 | r:16 | f4:2.! r:14 | r:16 | f4:2.! r:14 | r:16 | f4:2.! r:14 | e4:2.! r:14',
    2: 'c5:2.! r:4 c5:2. r:8 | c5:2.! r:14 | d5:2.! r:4 d5:2. r:8 | d5:2.! r:14 | c5:2.! r:4 c5:2. r:8 | c5:2.! r:14 | b4:2.! r:4 b4:2. r:8 | bb4:2.! r:6 bb4:2. r:2 e5:4!',
    3: `c5:2.! r:4 c5:2. r:2 f4:2 ab4:2 bb4:2 | c5:2.! r:2 eb5:2 c5:2 bb4:2 ab4:2 f4:4 | d5:2.! r:4 d5:2. r:2 f4:2 ab4:2 c5:2 | d5:2.! r:2 f5:2 d5:2 c5:2 ab4:2 f4:4
      | c5:2.! r:4 c5:2. r:2 c5:2 eb5:2 f5:2 | ab5:2.! r:2 f5:2 eb5:2 c5:2 b4:2 bb4:2 ab4:2 | b4:2.! r:4 b4:2. r:2 eb5:2 f5:2 ab5:2 | g5:2.! r:2 e5:2 db5:2 bb4:2. r:2 e5:4!`,
    4: `c5:2.! r:2 f4:1 ab4:1 bb4:1 b4:1 c5:2. r:2 eb5:2 f5:2 | ab5:2.! r:2 f5:2 ab5:2 f5:2 eb5:2 c5:2 ab4:2 | d5:2.! r:2 f4:1 ab4:1 c5:1 d5:1 f5:2. r:2 g5:2 ab5:2 | bb5:2.! r:2 ab5:2 f5:2 d5:2 c5:2 ab4:2 f4:2
      | c5:2.! r:2 c5:t eb5:t f5:t ab5:4^! f5:2 eb5:2 | f5:2.! r:2 ab5:2 bb5:2 ab5:2 f5:2 eb5:2 c5:2 | b4:2.! r:2 eb5:1 f5:1 ab5:1 f5:1 eb5:2. r:2 b4:2 ab4:2 | g5:2.! r:2 e5:2 db5:2 bb4:2. r:2 e5:4!`,
  },
  perc: {
    1: 'rim+hat:2! r:14 | r:16',
    2: 'rim+hat:2! r:4 rim:2 r:8 | rim+hat:2! r:14 | rim+hat:2! r:4 rim:2 r:8 | rim+hat:2! r:14 | rim+hat:2! r:4 rim:2 r:8 | rim+hat:2! r:14 | rim+hat:2! r:4 rim:2 r:8 | rim+hat:2! r:6 rim:2 r:2 rim+hat:4!',
    3: `rim+hat:2! r:4 rim:2 r:2 bh:2 bh:2 bl:2 | rim+hat:2! r:2 bh:2 bl:2 wb:2 r:2 bh:2 bl:2 | rim+hat:2! r:4 rim:2 r:2 bh:2 bh:2 bl:2 | rim+hat:2! r:2 bh:2 bl:2 wb:2 r:2 bh:2 bl:2
      | rim+hat:2! r:4 rim:2 r:2 bh:2 bh:2 bl:2 | rim+hat:2! r:2 bh:2 bl:2 wb:2 r:2 bh:2 bl:2 | rim+hat:2! r:4 rim:2 r:2 bh:2 bh:2 bl:2 | rim+hat:2! r:2 bh:1 bh:1 bl:2 rim:2 bl:2 rim+hat:4!`,
    4: `rim+hat:2! r:2 bh:1 bh:1 bl:2 rim:2 wb:2 bh:t bh:t bl:t | rim+hat:2! bh:2 bl:2 bh:1 bh:1 bl:2 wb:2 wb:2 bh:1 bl:1 | rim+hat:2! r:2 bh:1 bh:1 bl:2 rim:2 wb:2 bh:t bh:t bl:t | rim+hat:2! bh:2 bl:2 bh:1 bh:1 bl:2 wb:2 wb:2 bh:1 bl:1
      | rim+hat:2! r:2 bh:1 bh:1 bl:2 rim:2 wb:2 bh:t bh:t bl:t | rim+hat:2! bh:2 bl:2 bh:1 bh:1 bl:2 wb:2 wb:2 bh:1 bl:1 | rim+hat:2! r:2 bh:1 bh:1 bl:2 rim:2 wb:2 bh:t bh:t bl:t | rim+hat:2! r:2 bh:1 bh:1 bl:2 rim:2 bl:2 rim+hat:4!`,
  },
};
for (const p of PLAYERS) stop[p].solo = stop[p][4];

// ---------------------------------------------------------------- the tag: the end of the tune twice, an amen, and back to the riff
//           Fm7 Bb9 | Fm7 Bb9 | Dbmaj7 C7 | Fm6
const P_TAG_1 = 'r:6 Fm7:2, r:8 | r:6 Fm7:2, r:8 | DbM:8, C7:8, | Fm6:12, r:4';
const SAX_TAG_2 = 'r:2 c4:2 f4:2 ab4:2 c5:4 bb4:2 ab4:2 | r:2 c4:2 f4:2 ab4:2 c5:4 bb4:2 ab4:2 | f4:2 ab4:2 c5:4 bb4:2 g4:2 e4:4 | f4:12 r:4';
const tag = {
  bass: {
    1: 'f2:8 bb1:8 | f2:8 bb1:8 | db2:8 c2:8 | f1:16',
    2: 'f2:6 c3:2 bb2:6 d3:2 | f2:6 c3:2 bb2:6 d3:2 | db3:6 ab2:2 c3:6 e2:2 | f2:12 r:4',
    3: 'f2:4 c3:2 eb3:2 bb2:4 d3:2 f3:2 | f3:4 eb3:2 c3:2 bb2:4 ab2:2 g2:2 | db3:4 f3:2 ab3:2 c3:4 bb2:2 e2:2 | f2:8 r:2 c3:2 eb3:2 c3:2',
    4: 'f2:2! f2:2 c3:2 f3:2 bb2:2! bb2:2 d3:2 ab3:2 | f3:2! eb3:2 c3:2 ab2:2 bb2:2! d3:2 f3:2 ab2:2 | db3:2! f3:2 ab3:2 f3:2 c3:2! e3:2 bb2:2 e2:2 | f2:4! f1:8 r:4',
    solo: 'ab3:6 f3:2 d3:6 f3:2 | ab3:4 f3:2 eb3:2 d3:4 c3:2 ab2:2 | db3:6 f3:2 e3:6 c3:2 | f2:12 r:4',
    walk: 'f2:4 c3:4 bb2:4 d3:4 | f2:4 c3:4 bb2:4 d3:4 | db3:4 ab2:4 c3:4 e2:4 | f2:12 r:4',
  },
  piano: {
    1: P_TAG_1,
    2: 'Fm7:6 r:2 Bb9:6 r:2 | Fm7:6 r:2 Bb9:6 r:2 | DbM:6 r:2 C7:6 r:2 | Fm6:14 r:2',
    3: 'Fm7x:4 r:2 Fm7x:2. Bb9x:4 r:2 Bb9x:2. | Fm7x:4 r:2 Fm7x:2. Bb9x:4 r:2 Bb9x:2. | DbMx:6 DbMx:2. C7x:6 C7x:2! | Fm6:14 r:2',
    4: "Fm7x':2! r:2 Fm7x':2 r:2 Bb9x':2! r:2 Bb9x':2 Bb9x:2 | Fm7x':2! r:2 Fm7x':2 r:2 Bb9x':2! r:2 Bb9x':2 Bb9x:2 | DbMx':4! DbMx':2 DbMx:2 C7x':4! C7x':2 C7x:2 | Fm6':12! r:4",
    solo: ['c5:2 f5:2 ab5:4 f5:2 d5:2 f5:2 d5:2 | c5:2 f5:2 ab5:4 bb5:2 ab5:2 f5:2 d5:2 | f5:4 c5:2 ab4:2 e5:4 db5:2 bb4:2 | c5:2 ab4:2 f4:8 r:4', P_TAG_1],
    lead: SAX_TAG_2,
    time: 'r:4 Fm7:2. r:6 Bb9:2. r:2 | % | r:4 DbM:2. r:6 C7:2. r:2 | Fm6:12 r:4',
    roots: 'f2:8 bb2:8 | f2:8 bb2:8 | db3:8 c3:8 | f2:14 r:2',
  },
  sax: {
    1: 'r:8 c5:8, | r:8 c5:8, | ab4:8, g4:8, | f4:12, r:4',
    2: SAX_TAG_2,
    3: 'r:2 c4:2 f4:2 ab4:2 c5:4 bb4:2 ab4:2 | f4:2 c4:2 f4:2 ab4:2 c5:2 eb5:2 d5:2 c5:2 | ab4:2 c5:2 f5:4^ e5:2 db5:2 bb4:2 g4:2 | f4:12 r:4',
    4: 'r:2 c5:2 f5:2 ab5:6^! g5:2 f5:2 | d5:2 c5:2 f5:2 ab5:2 bb5:4! ab5:2 f5:2 | ab5:6^! f5:2 e5:2 db5:2 bb4:2 g4:2 | f5:12! r:4',
  },
  perc: {
    1: 'r:4 hat:4, r:4 hat:4, | % | % | hat:4, r:12',
    2: PERC_2 + ' | % | % | ride+hat:8 r:8',
    3: 'ride:4 ride+hat:2 ride:2, ride:4 ride+hat+rim:2 ride:2, | % | ride:4 ride+hat:2 bh:2 ride:4 rim+hat:2 bl:2 | ride+hat:8! r:8',
    4: 'ride:4! ride+hat:2 bh:2 ride:4 ride+hat+rim:2 bl:2 | ride:4 ride+hat:2 bh:1 bh:1 ride:2 bl:2 ride+hat+rim:2 wb:2 | ride:4! hat+bh:2 bh:2 ride:4! hat+bl:2 bl:2 | ride+hat+rim:8! r:8',
    solo: PERC_SOLO,
  },
};
tag.sax.solo = tag.sax[3];

// ---------------------------------------------------------------- the form, and what the band does if nobody leads it
/* arc: from which bar of the section, the strengths [bass, piano, sax, percussion].
   The bass opens alone at 1: with the piano out it plays one step fuller (rule 2), so what is heard is the riff itself. */
const CHORUS_HARMONY = 'Fm7 | Bb9 | Fm7 | F7 | Bbm7 | Eb9 | Ab | Db9 | Go | C7 | Fm7 Bb9 | Fm7 C7';
/* harmony: the chords of the section, one bar between bars "|" (two names in a bar: half a bar each), by the names in CHORDS below.
   Like a part, a harmony shorter than its section goes round and round. */
export const SECTIONS = [
  { id: 'riff',      name: 'The riff',          bars: 8, harmony: 'Fm7 | Bb9',  parts: riff,           arc: { 0: [1, 0, 0, 0], 4: [2, 1, 0, 1] } },
  { id: 'tune',      name: 'The tune',          bars: 12, harmony: CHORUS_HARMONY, parts: tuneParts,      arc: { 0: [2, 2, 2, 2], 8: [3, 2, 3, 2] } },
  { id: 'middle',    name: 'The quiet middle',  bars: 8, harmony: 'Ab | DbA | Ab | Ebs | DbM | Bbm7 | Go | C7',  parts: middle,         arc: { 0: [2, 2, 1, 1] } },
  { id: 'saxsolo',   name: 'Sax solo',          bars: 12, harmony: CHORUS_HARMONY, parts: saxSoloParts,   arc: { 0: [2, 2, 2, 2], 4: [3, 2, 3, 2], 8: [3, 3, 3, 3] } },
  { id: 'pianosolo', name: 'Piano solo',        bars: 12, harmony: CHORUS_HARMONY, parts: pianoSoloParts, arc: { 0: [2, 2, 0, 2], 4: [3, 2, 1, 2], 8: [3, 3, 2, 3] } },
  { id: 'stop',      name: 'Stop-time',         bars: 8, harmony: 'Fm7 | Fm7 | Bb9 | Bb9 | Fm7 | Fm7 | Db9 | C7',  parts: stop,           arc: { 0: [2, 2, 3, 2], 4: [3, 2, 2, 2], 6: [3, 2, 2, 3] } },
  { id: 'tune2',     name: 'The tune, bigger',  bars: 12, harmony: CHORUS_HARMONY, parts: tuneParts,      arc: { 0: [3, 3, 3, 3], 8: [4, 4, 4, 3] } },
  { id: 'tag',       name: 'The tag',           bars: 4, harmony: 'Fm7 Bb9 | Fm7 Bb9 | DbM C7 | Fm6',  parts: tag,            arc: { 0: [3, 3, 3, 2], 2: [2, 2, 2, 2], 3: [1, 1, 1, 1] } },
];
export const TOTAL_BARS = SECTIONS.reduce((n, s) => n + s.bars, 0);
{ let at = 0; for (const s of SECTIONS) { s.start = at; at += s.bars; } }

/* which section a bar of the piece is in (bars count from 0 and go round) */
export function whereIs(bar) {
  const b = ((bar % TOTAL_BARS) + TOTAL_BARS) % TOTAL_BARS, s = SECTIONS.find(x => b >= x.start && b < x.start + x.bars);
  return { section: s, index: SECTIONS.indexOf(s), bar: b - s.start, songBar: b };
}
/* the band's own strengths at a bar: { bass, piano, sax, perc } */
export function arcAt(bar) {
  const w = whereIs(bar); let pick = w.section.arc[0];
  for (const k of Object.keys(w.section.arc).map(Number).sort((a, b) => a - b)) if (k <= w.bar) pick = w.section.arc[k];
  return Object.fromEntries(PLAYERS.map((p, i) => [p, pick[i]]));
}

// ---------------------------------------------------------------- the harmony, for a page where a person takes a player's chair
/* For each chord: what it is called, its root, its own notes, and a "safe" scale: notes that can be held over the chord without sounding wrong
   (the chord's notes and the gentle ones between them; the notes that rub are left out). The names are the piano chord names without the "x". */
const pcs = text => text.split(' ').map(n => midi(n + '4') % 12);
export const CHORDS = {
  Fm7:  { says: 'Fm7',     root: 'f',  tones: 'f ab c eb',     scale: 'f g ab bb c eb' },
  Bb9:  { says: 'Bb9',     root: 'bb', tones: 'bb d f ab c',   scale: 'bb c d f g ab' },
  F7:   { says: 'F7#9',    root: 'f',  tones: 'f a c eb ab',   scale: 'f ab a c eb' },
  Bbm7: { says: 'Bbm7',    root: 'bb', tones: 'bb db f ab',    scale: 'bb c db eb f ab' },
  Eb9:  { says: 'Eb9',     root: 'eb', tones: 'eb g bb db f',  scale: 'eb f g bb c db' },
  Ab:   { says: 'Abmaj7',  root: 'ab', tones: 'ab c eb g',     scale: 'ab bb c eb f g' },
  Db9:  { says: 'Db9',     root: 'db', tones: 'db f ab b eb',  scale: 'db eb f g ab bb b' },
  Go:   { says: 'Gm7b5',   root: 'g',  tones: 'g bb db f',     scale: 'g bb c db eb f' },
  C7:   { says: 'C7#9',    root: 'c',  tones: 'c e g bb eb',   scale: 'c db eb e g ab bb' },
  DbM:  { says: 'Dbmaj7',  root: 'db', tones: 'db f ab c',     scale: 'db eb f g ab bb c' },
  DbA:  { says: 'Db/Ab',   root: 'ab', tones: 'db f ab',       scale: 'ab bb db eb f' },
  Ebs:  { says: 'Eb9sus',  root: 'eb', tones: 'eb ab bb db f', scale: 'eb f ab bb c db' },
  Fm6:  { says: 'Fm6',     root: 'f',  tones: 'f ab c d',      scale: 'f g ab bb c d' },
};
/* harmonyAt(bar, place) -> the chord the band is on at a bar of the piece (bars count from 0 and go round) and a place in it (sixteenths, 0 to 16):
   { name, says, root, tones, scale }: root a pitch class 0 to 11 (0 is C), tones and scale lists of pitch classes, root first.
   pitchesIn(list, low, high) turns such a list into MIDI notes for an instrument's range. */
export function harmonyAt(bar, place = 0) {
  const w = whereIs(bar), bars = w.section.harmony.split('|').map(b => b.trim().split(/\s+/)), names = bars[w.bar % bars.length];
  const name = names[Math.min(names.length - 1, Math.floor(place / 16 * names.length))], c = CHORDS[name];
  return { name, says: c.says, root: pcs(c.root)[0], tones: pcs(c.tones), scale: pcs(c.scale) };
}
export function pitchesIn(list, low, high) { const out = []; for (let m = low; m <= high; m++) if (list.includes(m % 12)) out.push(m); return out; }

// ---------------------------------------------------------------- the rules: who plays what, given the strengths
const LOUD = { 1: 0.5, 2: 0.66, 3: 0.8, 4: 0.93 };
const cache = new Map();
function barsOf(text, where) { let b = cache.get(text); if (!b) { b = parse(text, where); cache.set(text, b); } return b; }
const lines = v => v == null ? [] : Array.isArray(v) ? v : [v];

/* plan(bar, levels, solo) -> { section, bar, eff, what, events }
   levels: { bass, piano, sax, perc } each 0 to 4; solo: a player's name or null.
   eff: the strength each player really plays at; what: the name of the part chosen ("2", "walk", "lead+1", "solo"…);
   events: [{ player, p, len, hold, notes, vel, short, scoop, late, tri }] for this one bar, p counted from the bar line. */
export function plan(bar, levels, solo = null) {
  const w = whereIs(bar), P = w.section.parts, eff = {}, what = {}, events = [];
  for (const p of PLAYERS) eff[p] = solo ? (p === solo ? 'solo' : Math.min(levels[p], 1)) : levels[p];
  const n = p => eff[p] === 'solo' ? 3 : eff[p];
  const add = (player, text, vel, tag, octaves) => {
    const bars = barsOf(text, `${w.section.id} ${player} ${tag}`), evs = bars[w.bar % bars.length];
    for (const e of evs) {
      let notes = e.notes;
      if (octaves) notes = notes.flatMap(m => m - 12 >= RANGE[player][0] ? [m - 12, m] : [m]);
      events.push({ player, p: e.p, len: e.len, hold: e.hold, notes, tri: e.tri, short: e.short, scoop: e.scoop, late: e.late, vel: Math.min(1, vel * (e.acc ? 1.2 : 1) * (e.soft ? 0.62 : 1)) });
    }
  };
  for (const p of PLAYERS) {
    const part = P[p]; let s = eff[p];
    if (!s) { what[p] = 'out'; continue; }
    if (s === 'solo') { lines(part.solo).forEach((t, i) => add(p, t, i ? LOUD[1] : 0.88, 'solo')); what[p] = 'solo'; continue; }
    if (p === 'bass') {
      if (n('piano') === 0) { s = Math.min(4, s + 1); what[p] = String(s); }                                  // rule 2
      else if (n('perc') === 0 && s === 2 && part.walk) { add(p, part.walk, LOUD[2], 'walk'); what[p] = 'walk'; continue; }   // rule 3
    }
    if (p === 'piano') {
      if (n('bass') === 0 && s >= 2 && part.roots) add(p, part.roots, 0.5, 'roots');                          // rule 4
      if (n('sax') <= 1 && s >= 2 && part.lead) {                                                             // rule 1
        add(p, part.lead, LOUD[s] + 0.04, 'lead', s === 4); lines(part[s - 1]).forEach(t => add(p, t, LOUD[s - 1] * 0.9, String(s - 1)));
        what[p] = 'lead+' + (s - 1); continue;
      }
      if (n('perc') === 0 && s === 2 && part.time) { add(p, part.time, LOUD[2], 'time'); what[p] = 'time'; continue; }   // rule 3
    }
    lines(part[s]).forEach((t, i) => add(p, t, i ? LOUD[Math.max(1, s - 1)] * 0.9 : LOUD[s], String(s)));
    what[p] = what[p] || String(s);
  }
  return { section: w.section, index: w.index, bar: w.bar, songBar: w.songBar, eff, what, events };
}

/* every string of the piece, read and checked: returns a list of problems (empty when all is well) and what was counted */
export function validate() {
  const bad = []; let parts = 0, barsRead = 0; const span = {};
  for (const s of SECTIONS) { const hb = s.harmony.split('|'); if (s.bars % hb.length) bad.push(`${s.id}: its harmony does not go evenly into ${s.bars} bars`); for (const n of s.harmony.split(/[\s|]+/)) if (n && !CHORDS[n]) bad.push(`${s.id}: no chord called "${n}" in its harmony`); }
  for (const k in CHORDS) { const c = CHORDS[k]; for (const t of pcs(c.tones)) if (!pcs(c.scale).includes(t)) bad.push(`${k}: a chord note is missing from its scale`); if (VOICINGS[k]) for (const n of VOICINGS[k].split('+')) if (!pcs(c.scale).includes(midi(n) % 12)) bad.push(`${k}: the piano's ${n} is not in its scale`); }
  for (const s of SECTIONS) for (const p of PLAYERS) {
    const part = s.parts[p];
    for (const k of ['1', '2', '3', '4', 'solo']) if (part[k] == null) bad.push(`${s.id} ${p}: no part "${k}"`);
    for (const k of Object.keys(part)) for (const text of lines(part[k])) {
      const where = `${s.id} ${p} ${k}`; let bars;
      try { bars = barsOf(text, where); } catch (e) { bad.push(e.message); continue; }
      parts++; barsRead += bars.length;
      if (s.bars % bars.length) bad.push(`${where}: ${bars.length} bars do not go evenly into ${s.bars}`);
      bars.forEach((bar, bi) => { for (const e of bar) for (const m of e.notes) {
        if (p === 'perc') { if (typeof m !== 'string') bad.push(`${where} bar ${bi + 1}: a pitch in the percussion`); continue; }
        if (typeof m !== 'number') { bad.push(`${where} bar ${bi + 1}: a percussion name in a pitched part`); continue; }
        const [lo, hi] = RANGE[p]; if (m < lo || m > hi) bad.push(`${where} bar ${bi + 1}: ${noteName(m)} is outside the ${p}`);
        const key = `${p} ${k}`; span[key] = span[key] || [m, m]; span[key][0] = Math.min(span[key][0], m); span[key][1] = Math.max(span[key][1], m);
      } });
    }
  }
  return { bad, parts, bars: barsRead, span };
}
