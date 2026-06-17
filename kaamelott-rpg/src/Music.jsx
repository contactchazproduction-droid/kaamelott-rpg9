import { useEffect, useRef, useState } from "react";

export default function AmbientMusic({ phase, sceneId, inCombat }) {
  const ctxRef = useRef(null);
  const nodesRef = useRef([]);
  const [enabled, setEnabled] = useState(false);
  const [started, setStarted] = useState(false);

  const stopAll = () => {
    nodesRef.current.forEach(n => { try { n.stop(); } catch(e) {} });
    nodesRef.current = [];
  };

  const playMelody = (ctx, notes, bpm = 120) => {
    const beat = 60 / bpm;
    notes.forEach(([freq, dur, time, vol = 0.08]) => {
      if (!freq) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + time);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + time + 0.02);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + time + dur * beat - 0.05);
      osc.start(ctx.currentTime + time);
      osc.stop(ctx.currentTime + time + dur * beat);
      nodesRef.current.push(osc);
    });
  };

  const playAmbiance = (ctx, type) => {
    const beat = 0.5;
    if (type === "medieval") {
      // Mélodie médiévale douce en boucle
      const melody = [
        [261, 1, 0], [293, 0.5, 0.5], [329, 0.5, 1], [349, 1, 1.5],
        [329, 0.5, 2.5], [293, 0.5, 3], [261, 2, 3.5],
        [220, 1, 6], [246, 0.5, 7], [261, 1.5, 7.5],
        [246, 0.5, 9.5], [220, 2, 10],
      ];
      melody.forEach(([f, d, t]) => playMelody(ctx, [[f, d, t * beat, 0.06]]));
      // Drone de fond
      const drone = ctx.createOscillator();
      const droneGain = ctx.createGain();
      drone.connect(droneGain); droneGain.connect(ctx.destination);
      drone.type = "sine"; drone.frequency.value = 65;
      droneGain.gain.value = 0.02;
      drone.start(); drone.stop(ctx.currentTime + 14);
      nodesRef.current.push(drone);
    } else if (type === "combat") {
      // Rythme de combat tendu
      const perc = [0, 0.5, 1, 1.25, 1.5, 2, 2.5, 2.75, 3, 3.5];
      perc.forEach(t => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.connect(g); g.connect(ctx.destination);
        osc.type = "square"; osc.frequency.value = t % 1 === 0 ? 80 : 60;
        g.gain.setValueAtTime(0, ctx.currentTime + t * 0.5);
        g.gain.linearRampToValueAtTime(0.05, ctx.currentTime + t * 0.5 + 0.02);
        g.gain.linearRampToValueAtTime(0, ctx.currentTime + t * 0.5 + 0.15);
        osc.start(ctx.currentTime + t * 0.5);
        osc.stop(ctx.currentTime + t * 0.5 + 0.2);
        nodesRef.current.push(osc);
      });
      // Mélodie urgente
      [[392,0.5,0],[440,0.5,0.5],[392,0.5,1],[349,1,1.5],[392,0.5,2.5],[440,1,3]].forEach(
        ([f,d,t]) => playMelody(ctx, [[f,d,t*0.5,0.07]])
      );
    } else if (type === "victory") {
      [[523,0.5,0],[659,0.5,0.25],[784,0.5,0.5],[1047,1,0.75],[784,0.5,1.75],[659,0.5,2],[523,1.5,2.5]].forEach(
        ([f,d,t]) => playMelody(ctx, [[f,d,t,0.1]])
      );
    }
  };

  const start = () => {
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    setEnabled(true);
    setStarted(true);
  };

  useEffect(() => {
    if (!enabled || !ctxRef.current) return;
    stopAll();
    const type = inCombat ? "combat" : phase === "fin" ? "victory" : "medieval";
    playAmbiance(ctxRef.current, type);
    let interval;
    if (type !== "victory") {
      const duration = type === "combat" ? 4000 : 14000;
      interval = setInterval(() => {
        stopAll();
        playAmbiance(ctxRef.current, type);
      }, duration);
    }
    return () => { clearInterval(interval); stopAll(); };
  }, [enabled, phase, inCombat]);

  return (
    <button onClick={enabled ? () => { setEnabled(false); stopAll(); } : start}
      style={{ position: "fixed", bottom: 20, right: 20, zIndex: 500, background: "rgba(13,10,6,0.9)", border: "1px solid rgba(212,168,67,0.3)", color: "#7a5c2a", borderRadius: 100, padding: "8px 16px", cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
      {enabled ? "🔇 Son OFF" : "🎵 Son ON"}
    </button>
  );
}
