"use client";

import { useEffect, useRef, useState } from "react";
import "./quiet-door.css";

// Shown levels: a busy Indian street, and the same street behind a door whose seals take up to 45 dB off (Wesmarc's acoustic rating).
const STREET_DB = 72, ROOM_DB = 27;

type Rig = { ctx: AudioContext; muffle: BiquadFilterNode; level: GainNode; meter: AnalyserNode; timer: number };

/** Street sound synthesised in the browser: brown-noise traffic, tyre hiss and the odd horn. No recordings. */
function buildStreet(): Rig {
  const ctx = new AudioContext();
  const muffle = ctx.createBiquadFilter();
  muffle.type = "lowpass";
  muffle.frequency.value = 16000;
  const level = ctx.createGain();
  const meter = ctx.createAnalyser();
  meter.fftSize = 2048;
  muffle.connect(level).connect(meter).connect(ctx.destination);

  const noise = (brown: boolean) => {
    const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      data[i] = brown ? (last = (last + 0.02 * w) / 1.02) * 3.5 : w;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    return src;
  };
  const rumble = noise(true), rumbleGain = ctx.createGain();
  rumbleGain.gain.value = 0.9;
  rumble.connect(rumbleGain).connect(muffle);
  const hiss = noise(false), band = ctx.createBiquadFilter(), hissGain = ctx.createGain();
  band.type = "bandpass";
  band.frequency.value = 1400;
  band.Q.value = 0.6;
  hissGain.gain.value = 0.05;
  hiss.connect(band).connect(hissGain).connect(muffle);
  rumble.start();
  hiss.start();

  // A two-tone horn every few seconds.
  const horn = () => {
    const t = ctx.currentTime, g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.07, t + 0.03);
    g.gain.setValueAtTime(0.07, t + 0.28);
    g.gain.linearRampToValueAtTime(0, t + 0.36);
    g.connect(muffle);
    for (const f of [392, 494]) {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f * (0.97 + Math.random() * 0.06);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.4);
    }
  };
  const timer = window.setInterval(() => { if (Math.random() < 0.45) horn(); }, 1600);
  return { ctx, muffle, level, meter, timer };
}

/** "Close the door on the city": play the street, close the door, hear what the seals take away. */
export default function QuietDoor() {
  const [playing, setPlaying] = useState(false);
  const [closed, setClosed] = useState(false);
  const dbEl = useRef<HTMLElement>(null);
  const rig = useRef<Rig | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const closedRef = useRef(false);

  const stop = () => {
    const r = rig.current;
    if (!r) return;
    clearInterval(r.timer);
    r.ctx.close();
    rig.current = null;
    setPlaying(false);
  };

  const play = () => {
    if (rig.current) return stop();
    const r = buildStreet();
    rig.current = r;
    applyDoor(r, closedRef.current, true);
    setPlaying(true);
  };

  const applyDoor = (r: Rig, shut: boolean, now = false) => {
    const t = r.ctx.currentTime, k = now ? 0.001 : 0.25;
    r.muffle.frequency.setTargetAtTime(shut ? 320 : 16000, t, k);
    r.level.gain.setTargetAtTime(shut ? 0.08 : 1, t, k);
  };

  const toggleDoor = () => {
    const shut = !closedRef.current;
    closedRef.current = shut;
    setClosed(shut);
    if (rig.current) applyDoor(rig.current, shut);
  };

  // Draw the waveform and ease the shown level towards the door's state; quiet when nothing plays.
  useEffect(() => {
    let raf = 0, shown = STREET_DB;
    const c = canvas.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const data = new Uint8Array(2048);
    const draw = () => {
      const r = rig.current, w = (c.width = c.clientWidth * devicePixelRatio), h = (c.height = c.clientHeight * devicePixelRatio);
      g.clearRect(0, 0, w, h);
      g.lineWidth = 1.5 * devicePixelRatio;
      g.strokeStyle = closedRef.current ? "#cbbfb3" : "#e0636a";
      g.beginPath();
      if (r) r.meter.getByteTimeDomainData(data);
      for (let i = 0; i < 512; i++) {
        const v = r ? (data[i * 4] - 128) / 128 : 0, x = (i / 511) * w, y = h / 2 + v * h * 0.9;
        if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.stroke();
      const target = closedRef.current ? ROOM_DB : STREET_DB;
      shown += (target - shown) * 0.06;
      if (dbEl.current) dbEl.current.textContent = String(Math.round(shown + (r ? Math.random() * 2 - 1 : 0))); // per frame, so no re-render
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Silence it when it scrolls out of view or the page changes.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }, { threshold: 0 });
    if (root.current) io.observe(root.current);
    return () => { io.disconnect(); stop(); };
  }, []);

  return (
    <div className={`qd${closed ? " shut" : ""}`} ref={root}>
      <div className="qd-in">
      <div className="qd-door" aria-hidden="true"><span className="qd-leaf" /><span className="qd-seal" /></div>
      <div className="qd-read">
        <output aria-live="off"><b ref={dbEl}>{STREET_DB}</b> dB</output>
        <p>{closed ? "Behind a closed Wesmarc door." : "Your street, door open."}</p>
      </div>
      <canvas ref={canvas} className="qd-wave" aria-hidden="true" />
      <div className="qd-ctl">
        <button type="button" className="btn" aria-pressed={playing} onClick={play}>{playing ? "Stop the sound" : "Play the street"}</button>
        <button type="button" className="btn ghost" aria-pressed={closed} onClick={toggleDoor}>{closed ? "Open the door" : "Close the door"}</button>
      </div>
      <p className="qd-note" role="status">
        {playing ? (closed ? "The seals take up to 45 dB off. Listen to what is left." : "Now close the door.") : "Sound plays only when you press Play."}
      </p>
      </div>
    </div>
  );
}
