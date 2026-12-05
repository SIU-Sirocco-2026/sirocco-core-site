// SPDX-License-Identifier: Apache-2.0

import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const fromHere = (path) => fileURLToPath(new URL(path, import.meta.url));
const timeline = JSON.parse(await readFile(fromHere("./src/timeline.json"), "utf8"));
const lastShot = timeline.shots.at(-1);
const duration = lastShot.start + lastShot.duration;
const sampleRate = 48_000;
const generated = "./public/generated/";
const count = duration * sampleRate;
const beat = 60 / timeline.bpm;
const tau = Math.PI * 2;

function stereo() {
  return [new Float32Array(count), new Float32Array(count)];
}

function add(stem, start, length, pan, sound) {
  const gains = [Math.sqrt((1 - pan) / 2), Math.sqrt((1 + pan) / 2)];
  const offset = Math.round(start * sampleRate);
  const samples = Math.min(count - offset, Math.floor(length * sampleRate));
  for (let i = 0; i < samples; i++) {
    const sample = sound(i / sampleRate, i);
    stem[0][i + offset] += gains[0] * sample;
    stem[1][i + offset] += gains[1] * sample;
  }
}

function noise(i) {
  const z = Math.imul(i ^ 0x74d2c10c, 0xed5ad4bb);
  return ((z ^ (z >>> 13)) >>> 0) / 2147483648 - 1;
}

function frequency(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function keys(stem, time, length, midi, gain, pan) {
  const freq = frequency(midi);
  add(stem, time, length, pan, (t) => {
    const edge = Math.min(1, t / .014, (length - t) / .08);
    return gain * edge * Math.exp(-3.2 * t) * (
      .8 * Math.sin(tau * freq * t) + .24 * Math.sin(tau * freq * 2.004 * t) * Math.exp(-4 * t) +
      .10 * Math.sin(tau * freq * 3.008 * t) * Math.exp(-9 * t)
    );
  });
}

function trackMusic() {
  const music = stereo();
  const chords = [
    [45, 57, 60, 64, 71],
    [41, 53, 57, 60, 64],
    [48, 55, 60, 64, 67],
    [43, 55, 59, 62, 69],
  ];
  const bars = Math.ceil(duration / (4 * beat));
  for (let bar = 0; bar < bars; bar++) {
    const finalBar = bar === bars - 1;
    const chord = chords[finalBar ? 2 : bar % chords.length];
    const start = bar * 4 * beat;
    const breakdown = bar === 0 || (start >= 17 && start < 19);
    const finale = start >= 28;
    chord.slice(1).forEach((note, index) => {
      const freq = frequency(note);
      add(music, start + .014 * index, 2.25, [-.55, .55, -.28, .28][index], (t) => {
        const envelope = Math.min(1, t / .24) * Math.min(1, (2.25 - t) / .48);
        return .027 * envelope * (.7 * Math.sin(tau * freq * t) + .18 * Math.sin(tau * (freq * 2 + .3) * t));
      });
    });
    for (const unit of [0, 1.5, 2.5, 3.5]) {
      const offsets = { 0: 1, 1.5: 3, 2.5: 2, 3.5: 4 };
      const note = chord[offsets[unit]] + 12;
      const time = start + unit * beat;
      keys(music, time, .68, note, breakdown ? .083 : .105, (unit % 2 ? .39 : -.39));
      keys(music, time + .38, .52, note, .028, (unit % 2 ? -.58 : .58));
    }
    for (let step = 0; step < 4; step++) {
      const startBeat = start + step * beat;
      if (!breakdown && !finalBar) {
        add(music, startBeat, .24, 0, (t) => (finale ? .27 : .23) * Math.min(1, t / .004) * Math.exp(-15 * t) *
          Math.sin(tau * (49 * t + 4.5 * (1 - Math.exp(-28 * t)))));
        const freq = frequency(chord[0]);
        add(music, startBeat + .14, .32, 0, (t) => .112 * Math.min(1, t / .018, (.32 - t) / .05) * Math.exp(-3.5 * t) *
          (.85 * Math.sin(tau * freq * t) + .22 * Math.sin(2 * tau * freq * t)));
        add(music, startBeat + .235, .098, step % 2 ? .15 : -.15, (t, i) => .033 * Math.exp(-46 * t) * (noise(i + bar * 1351) - noise(i + bar * 1351 - 1)));
        if (step % 2 === 1) {
          add(music, startBeat, .19, .07, (t, i) => Math.exp(-24 * t) * (.084 * (noise(i + step * 223) - noise(i + step * 223 - 1)) + .043 * Math.sin(tau * 161 * t)));
        }
      }
    }
  }
  [60, 64, 67, 72].forEach((note, index) => keys(music, duration - 1.6 + .034 * index, 1.5, note, .09, [-.55, -.2, .2, .55][index]));
  for (let i = count - sampleRate; i < count; i++) {
    const fade = (count - i) / sampleRate;
    music[0][i] *= fade;
    music[1][i] *= fade;
  }
  return music;
}

function trackEffects() {
  const effects = stereo();
  for (const shot of timeline.shots) {
    for (const [offset, type] of shot.cues) {
      const time = shot.start + offset;
      if (type === "air") {
        add(effects, time, .39, -.15, (t, i) => .091 * Math.sin(Math.PI * t / .39) ** 2 *
          (.5 * noise(Math.floor(i / 16) + 312) + .31 * Math.sin(tau * (260 * t + 225 * t * t))));
      } else if (type === "click") {
        add(effects, time, .12, .25, (t, i) => Math.exp(-44 * t) * (.077 * (noise(i + 517) - noise(i + 516)) +
          .069 * Math.sin(tau * (260 * t + 1.3 * (1 - Math.exp(-85 * t))))));
      } else if (type === "cut") {
        add(effects, time, .21, .04, (t, i) => .12 * Math.exp(-26 * t) *
          (.55 * noise(Math.floor(i / 9) + 4199) + .45 * Math.sin(tau * 104 * t)));
      } else if (type === "riser") {
        add(effects, time, .48, -.15, (t, i) => .115 * (t / .48) ** 2 * Math.min(1, (.48 - t) / .045) *
          (.6 * Math.sin(tau * (130 * t + 2100 * t * t)) + .4 * noise(Math.floor(i / 22) + 901)));
      } else if (type === "impact") {
        add(effects, time, .41, 0, (t, i) => .191 * Math.min(1, t / .005) * Math.exp(-14 * t) *
          (.8 * Math.sin(tau * (52 * t + 1.6 * (1 - Math.exp(-27 * t)))) + .2 * noise(Math.floor(i / 7) + 518)));
      } else if (type === "scan") {
        add(effects, time, .81, .2, (t) => .067 * Math.sin(Math.PI * t / .81) ** 2 *
          Math.sin(tau * (145 * t + 467 * t * t)));
      } else if (type === "resolve") {
        keys(effects, time, .74, 72, .116, -.18);
        keys(effects, time + .071, .65, 79, .092, .26);
        add(effects, time, .32, 0, (t) => .13 * Math.min(1, t / .008) * Math.exp(-12 * t) * Math.sin(tau * (67 * t + 1.2 * (1 - Math.exp(-29 * t)))));
      }
    }
  }
  return effects;
}

async function wav(name, stem) {
  const buffer = Buffer.alloc(44 + count * 4);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(buffer.length - 8, 4);
  buffer.write("WAVEfmt ", 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(2, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 4, 28);
  buffer.writeUInt16LE(4, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(count * 4, 40);
  for (let i = 0; i < count; i++) {
    for (let channel = 0; channel < 2; channel++) {
      const sample = Math.max(-1, Math.min(1, stem[channel][i]));
      buffer.writeInt16LE(Math.round(sample * 32767), 44 + i * 4 + channel * 2);
    }
  }
  await writeFile(fromHere(generated + name), buffer);
}

function clock(seconds) {
  return new Date(seconds * 1000).toISOString().slice(11, 23);
}

await mkdir(fromHere(generated), { recursive: true });
await copyFile(fromHere("./source/onboarding-motion.mp4"), fromHere(generated + "onboarding-motion.mp4"));

await wav("music.wav", trackMusic());
await wav("sfx.wav", trackEffects());

const captions = timeline.shots.flatMap(({ start, duration, captions }) =>
  captions.map(([offset, caption], index) => {
    const end = captions[index + 1]?.[0] ?? duration;
    if (offset < 0 || end <= offset || end > duration) throw new Error(`Invalid cue at ${start + offset}s`);
    return `${clock(start + offset)} --> ${clock(start + end)}\n${caption}`;
  })
);
await writeFile(fromHere(generated + "sirocco-core-tvc.vi.vtt"), `WEBVTT\n\n${captions.join("\n\n")}\n`, "utf8");
