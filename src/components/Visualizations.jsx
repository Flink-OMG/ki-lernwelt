import { useState, useEffect, useRef } from "react";

// ─── Kapitel 1: Was ist KI? ───────────────────────────────────────────────────
export function VisualizationKI({ color }) {
  const [phase, setPhase] = useState("idle"); // idle | normal | ki | done
  const [step, setStep] = useState(0);

  const start = () => { setPhase("normal"); setStep(0); };

  useEffect(() => {
    if (phase === "idle" || phase === "done") return;
    if (phase === "normal" && step < 3) {
      const t = setTimeout(() => setStep(s => s + 1), 700);
      return () => clearTimeout(t);
    }
    if (phase === "normal" && step === 3) {
      const t = setTimeout(() => { setPhase("ki"); setStep(0); }, 900);
      return () => clearTimeout(t);
    }
    if (phase === "ki" && step < 3) {
      const t = setTimeout(() => setStep(s => s + 1), 700);
      return () => clearTimeout(t);
    }
    if (phase === "ki" && step === 3) {
      const t = setTimeout(() => setPhase("done"), 600);
      return () => clearTimeout(t);
    }
  }, [phase, step]);

  const box = (label, emoji, active, glowColor) => ({
    padding: "12px 8px",
    borderRadius: 14,
    border: `2px solid ${active ? glowColor : "rgba(255,255,255,.12)"}`,
    background: active ? `${glowColor}18` : "rgba(255,255,255,.04)",
    textAlign: "center",
    transition: "all .4s ease",
    boxShadow: active ? `0 0 18px ${glowColor}50` : "none",
  });

  return (
    <div>
      <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 13, marginBottom: 18, lineHeight: 1.6 }}>
        Sieh den Unterschied zwischen einem normalen Computer und einer KI!
      </p>

      {/* Normaler Computer */}
      <div style={{ marginBottom: 14 }}>
        <p style={{ fontSize: 11, color: "#475569", fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>
          🔵 Normaler Computer
        </p>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div style={box("Eingabe", "⌨️", phase === "normal" && step >= 1, "#3b82f6")}>
            <div style={{ fontSize: 24 }}>⌨️</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>Eingabe</div>
          </div>
          <div style={{ fontSize: 18, color: "#475569", transition: "color .4s", ...(phase === "normal" && step >= 1 ? { color: "#3b82f6" } : {}) }}>→</div>
          <div style={box("Feste Regeln", "📋", phase === "normal" && step >= 2, "#3b82f6")}>
            <div style={{ fontSize: 24 }}>📋</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>Feste Regeln</div>
          </div>
          <div style={{ fontSize: 18, color: "#475569", transition: "color .4s", ...(phase === "normal" && step >= 2 ? { color: "#3b82f6" } : {}) }}>→</div>
          <div style={box("Ergebnis", step >= 3 ? (phase === "normal" ? "❌" : "✅") : "💻", phase === "normal" && step >= 3, "#f43f5e")}>
            <div style={{ fontSize: 24 }}>{phase === "normal" && step >= 3 ? "❌" : "💻"}</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>
              {phase === "normal" && step >= 3 ? "Unbekannt!" : "Ergebnis"}
            </div>
          </div>
        </div>
      </div>

      {/* KI */}
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontSize: 11, color: "#475569", fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>
          🟢 Künstliche Intelligenz
        </p>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div style={box("Daten", "📊", phase === "ki" && step >= 1, color)}>
            <div style={{ fontSize: 24 }}>📊</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>Daten</div>
          </div>
          <div style={{ fontSize: 18, color: "#475569", transition: "color .4s", ...(phase === "ki" && step >= 1 ? { color } : {}) }}>→</div>
          <div style={box("Lernen", "🧠", phase === "ki" && step >= 2, color)}>
            <div style={{ fontSize: 24 }}>🧠</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>Lernen</div>
          </div>
          <div style={{ fontSize: 18, color: "#475569", transition: "color .4s", ...(phase === "ki" && step >= 2 ? { color } : {}) }}>→</div>
          <div style={box("Antwort", phase === "ki" && step >= 3 ? "🤔" : "💡", phase === "ki" && step >= 3, "#10b981")}>
            <div style={{ fontSize: 24 }}>{phase === "ki" && step >= 3 ? "🤔" : "💡"}</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>
              {phase === "ki" && step >= 3 ? "Ich lerne!" : "Antwort"}
            </div>
          </div>
        </div>
      </div>

      {phase === "done" && (
        <div style={{ background: "rgba(16,185,129,.12)", border: "1px solid #10b981", borderRadius: 12, padding: 14, marginBottom: 16, textAlign: "center" }}>
          <p style={{ color: "#6ee7b7", fontSize: 14, fontWeight: 700 }}>
            ✅ Der Unterschied: KI lernt aus Erfahrungen – normale Computer nicht!
          </p>
        </div>
      )}

      <button
        onClick={start}
        style={{
          width: "100%", padding: "14px", borderRadius: 14, border: "none",
          background: `linear-gradient(135deg,${color},${color}cc)`,
          color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer",
        }}>
        {phase === "idle" ? "🎬 Zeig mir den Unterschied!" : "🔄 Nochmal zeigen"}
      </button>
    </div>
  );
}

// ─── Kapitel 2: Wie lernt KI? ─────────────────────────────────────────────────
const TRAIN_CARDS = [
  { emoji: "🐱", label: "Katze", correct: 0 },
  { emoji: "🐶", label: "Hund", correct: 1 },
  { emoji: "🐱", label: "Katze", correct: 0 },
  { emoji: "🐶", label: "Hund", correct: 1 },
  { emoji: "🐱", label: "Katze", correct: 0 },
];

export function VisualizationLernen({ color }) {
  const [step, setStep] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const pick = (choice) => {
    if (feedback !== null) return;
    const isOk = choice === TRAIN_CARDS[step].correct;
    setFeedback(isOk);
    if (isOk) setCorrect(c => c + 1);
    setTimeout(() => {
      setFeedback(null);
      if (step + 1 >= TRAIN_CARDS.length) setDone(true);
      else setStep(s => s + 1);
    }, 900);
  };

  const reset = () => { setStep(0); setCorrect(0); setFeedback(null); setDone(false); };

  const brainLevel = done ? 5 : step;
  const brainBright = 0.35 + brainLevel * 0.13;
  const brainGlow = brainLevel * 7;

  if (done) return (
    <div style={{ textAlign: "center", padding: "10px 0" }}>
      <div style={{
        fontSize: 80, marginBottom: 12,
        filter: `brightness(1) drop-shadow(0 0 24px ${color})`,
        animation: "float 2s ease-in-out infinite",
        display: "inline-block",
      }}>🧠</div>
      <h3 style={{ fontFamily: "'Fredoka One',sans-serif", fontSize: 24, color: "white", marginBottom: 8 }}>
        KI trainiert! 🎉
      </h3>
      <p style={{ color: "#94a3b8", marginBottom: 6, fontSize: 15 }}>
        {correct}/5 Beispiele richtig erkannt!
      </p>
      <div style={{ background: "rgba(255,255,255,.06)", borderRadius: 14, padding: 16, marginBottom: 20, textAlign: "left" }}>
        <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>
          💡 <strong style={{ color: "white" }}>Genau so</strong> funktioniert echtes Machine Learning!
          Millionen von Beispielen machen die KI immer klüger.
          Je mehr Beispiele – desto besser!
        </p>
      </div>
      <button onClick={reset} style={{ padding: "13px 28px", borderRadius: 14, border: "none", background: `linear-gradient(135deg,${color},${color}bb)`, color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
        🔄 Nochmal trainieren
      </button>
    </div>
  );

  return (
    <div>
      {/* Brain */}
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <div style={{
          fontSize: 60,
          filter: `brightness(${brainBright}) drop-shadow(0 0 ${brainGlow}px ${color})`,
          transition: "filter .6s ease",
          display: "inline-block",
        }}>🧠</div>
        <p style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>KI-Gehirn · {step}/5 Beispiele gelernt</p>
      </div>

      {/* Progress */}
      <div style={{ height: 7, background: "rgba(255,255,255,.08)", borderRadius: 4, marginBottom: 18, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${(step / 5) * 100}%`, background: `linear-gradient(90deg,${color},${color}aa)`, borderRadius: 4, transition: "width .5s ease" }} />
      </div>

      {/* Card */}
      <div style={{
        textAlign: "center", padding: "28px 0",
        borderRadius: 18, marginBottom: 16,
        background: feedback === true ? "rgba(16,185,129,.15)" : feedback === false ? "rgba(244,63,94,.15)" : "rgba(255,255,255,.055)",
        border: `2px solid ${feedback === true ? "#10b981" : feedback === false ? "#f43f5e" : "rgba(255,255,255,.1)"}`,
        transition: "all .3s ease",
      }}>
        <div style={{ fontSize: 76 }}>
          {feedback === null ? TRAIN_CARDS[step].emoji : feedback ? "✅" : "❌"}
        </div>
        <p style={{ fontSize: 13, color: "#64748b", marginTop: 8 }}>Bild {step + 1} von 5 · Was ist das?</p>
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 12 }}>
        {[{ label: "🐱 Katze", val: 0, bg: "linear-gradient(135deg,#f97316,#ea580c)" },
          { label: "🐶 Hund", val: 1, bg: "linear-gradient(135deg,#8b5cf6,#6d28d9)" }].map(btn => (
          <button key={btn.val} onClick={() => pick(btn.val)} disabled={feedback !== null} style={{
            flex: 1, padding: "15px", borderRadius: 14, border: "none",
            background: btn.bg, color: "white", fontWeight: 800, fontSize: 17,
            cursor: feedback !== null ? "default" : "pointer",
            opacity: feedback !== null ? 0.5 : 1, transition: "opacity .3s",
          }}>{btn.label}</button>
        ))}
      </div>

      <p style={{ textAlign: "center", fontSize: 12, color: "#475569", marginTop: 12 }}>
        Du bist der Trainer! Zeige der KI die richtigen Antworten. 🏋️
      </p>
    </div>
  );
}

// ─── Kapitel 3: Sprach-KI & LLMs ─────────────────────────────────────────────
const LLM_SCENES = [
  {
    start: "Die Katze sitzt auf dem",
    steps: [
      { words: [{ w: "Dach", p: 45 }, { w: "Sofa", p: 30 }, { w: "Tisch", p: 15 }, { w: "Mond", p: 10 }], chosen: 0 },
      { words: [{ w: "und", p: 60 }, { w: "im", p: 25 }, { w: "–", p: 10 }, { w: ".", p: 5 }], chosen: 0 },
      { words: [{ w: "schaut", p: 50 }, { w: "schläft", p: 35 }, { w: "wartet", p: 10 }, { w: "fliegt", p: 5 }], chosen: 0 },
    ],
  },
  {
    start: "Heute Nacht scheinen die",
    steps: [
      { words: [{ w: "Sterne", p: 55 }, { w: "Lichter", p: 25 }, { w: "Wolken", p: 15 }, { w: "Bäume", p: 5 }], chosen: 0 },
      { words: [{ w: "hell", p: 60 }, { w: "kalt", p: 20 }, { w: "weit", p: 15 }, { w: "leise", p: 5 }], chosen: 0 },
      { words: [{ w: "am", p: 50 }, { w: "über", p: 30 }, { w: "durch", p: 15 }, { w: "mit", p: 5 }], chosen: 0 },
    ],
  },
];

export function VisualizationLLM({ color }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [builtSentence, setBuiltSentence] = useState([]);
  const [showBubbles, setShowBubbles] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const scene = LLM_SCENES[sceneIdx];
  const currentStep = scene.steps[stepIdx];

  const advance = () => {
    if (stepIdx >= scene.steps.length) { setDone(true); return; }
    setShowBubbles(true);
    setChosen(null);
  };

  useEffect(() => {
    if (done || paused || chosen !== null) return;
    setShowBubbles(false);
    const t1 = setTimeout(() => advance(), 400);
    return () => clearTimeout(t1);
  }, [stepIdx, sceneIdx, paused, done]);

  useEffect(() => {
    if (!showBubbles || chosen !== null || paused) return;
    const t = setTimeout(() => {
      pickWord(currentStep.chosen);
    }, 1800);
    return () => clearTimeout(t);
  }, [showBubbles, chosen, paused]);

  const pickWord = (idx) => {
    setChosen(idx);
    setBuiltSentence(s => [...s, currentStep.words[idx].w]);
    setTimeout(() => {
      setShowBubbles(false);
      setChosen(null);
      if (stepIdx + 1 >= scene.steps.length) {
        setDone(true);
      } else {
        setStepIdx(s => s + 1);
      }
    }, 700);
  };

  const reset = (newScene) => {
    const ni = newScene !== undefined ? newScene : (sceneIdx + 1) % LLM_SCENES.length;
    setSceneIdx(ni);
    setStepIdx(0);
    setBuiltSentence([]);
    setShowBubbles(false);
    setChosen(null);
    setPaused(false);
    setDone(false);
  };

  const fullSentence = scene.start + (builtSentence.length ? " " + builtSentence.join(" ") : "");

  return (
    <div>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12, textAlign: "center" }}>
        Schau zu wie das KI-Sprachmodell Wort für Wort schreibt!
      </p>

      {/* Sentence display */}
      <div style={{ background: "rgba(255,255,255,.055)", borderRadius: 14, padding: "18px 16px", marginBottom: 16, minHeight: 72, display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
        <span style={{ fontSize: 15, color: "white", fontWeight: 700, lineHeight: 1.8 }}>{scene.start}</span>
        {builtSentence.map((w, i) => (
          <span key={i} style={{ fontSize: 15, color: color, fontWeight: 800, animation: "fadeUp .3s ease" }}> {w}</span>
        ))}
        {!done && <span style={{ width: 12, height: 18, background: color, borderRadius: 2, display: "inline-block", animation: "blink 1s infinite" }} />}
        {done && <span style={{ fontSize: 15, color: "#94a3b8" }}>.</span>}
      </div>

      {/* Word bubbles */}
      {showBubbles && currentStep && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16, justifyContent: "center" }}>
          {currentStep.words.map((w, i) => (
            <button
              key={i}
              onClick={() => { if (paused) pickWord(i); }}
              style={{
                padding: "8px 14px", borderRadius: 20,
                background: chosen === i ? `${color}40` : "rgba(255,255,255,.07)",
                border: `2px solid ${chosen === i ? color : i === currentStep.chosen && chosen === null ? `${color}60` : "rgba(255,255,255,.15)"}`,
                color: chosen === i ? color : "#e2e8f0",
                fontWeight: 700, fontSize: 13, cursor: paused ? "pointer" : "default",
                transform: chosen === i ? "scale(1.1)" : i === 0 && chosen === null ? "scale(1.04)" : "scale(1)",
                transition: "all .3s ease",
                boxShadow: i === 0 && chosen === null ? `0 0 12px ${color}40` : "none",
              }}>
              {w.w} <span style={{ fontSize: 11, color: "#64748b", marginLeft: 4 }}>{w.p}%</span>
            </button>
          ))}
        </div>
      )}

      {showBubbles && (
        <p style={{ textAlign: "center", fontSize: 12, color: "#64748b", marginBottom: 12 }}>
          {paused ? "Klicke ein Wort um es auszuwählen 👆" : "KI wählt das wahrscheinlichste Wort..."}
        </p>
      )}

      {done && (
        <div style={{ background: "rgba(16,185,129,.12)", border: "1px solid #10b981", borderRadius: 12, padding: 14, marginBottom: 14, textAlign: "center" }}>
          <p style={{ color: "#6ee7b7", fontSize: 14, fontWeight: 700 }}>✅ Satz fertig! Das ist Next Token Prediction!</p>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={() => setPaused(p => !p)}
          style={{
            flex: 1, padding: "12px", borderRadius: 12, border: `2px solid rgba(255,255,255,.2)`,
            background: "rgba(255,255,255,.06)", color: "white", fontWeight: 800, fontSize: 14, cursor: "pointer",
          }}>
          {paused ? "▶ Weiter (Auto)" : "⏸ Pause"}
        </button>
        <button
          onClick={() => reset()}
          style={{
            flex: 1, padding: "12px", borderRadius: 12, border: "none",
            background: `linear-gradient(135deg,${color},${color}bb)`, color: "white", fontWeight: 800, fontSize: 14, cursor: "pointer",
          }}>
          🔄 Neuer Satz
        </button>
      </div>
    </div>
  );
}

// ─── Kapitel 4: Bild-KI ───────────────────────────────────────────────────────
const VIZ_IMAGES = [
  { emoji: "🐕", label: "Hund", pct: 98 },
  { emoji: "🐱", label: "Katze", pct: 96 },
  { emoji: "🐦", label: "Vogel", pct: 94 },
];

const PIXEL_GRID = [
  ["#e05","#d14","#c03","#f26","#e15","#d04"],
  ["#f36","#e05","#d14","#c03","#f26","#e15"],
  ["#c03","#f26","#e05","#d14","#c03","#f26"],
  ["#d14","#c03","#f26","#e05","#d14","#c03"],
  ["#e15","#d04","#c13","#f26","#e05","#d14"],
  ["#f26","#e15","#d04","#c13","#f26","#e05"],
];

export function VisualizationBildKI({ color }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | pixels | analyzing | done
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");
  const img = VIZ_IMAGES[imgIdx];

  const analyze = () => {
    setPhase("pixels");
    setProgress(0);
    setStatusText("");
    setTimeout(() => { setPhase("analyzing"); setStatusText("Erkenne Muster..."); }, 1200);
    setTimeout(() => { setProgress(35); setStatusText("Analysiere Pixel..."); }, 1700);
    setTimeout(() => { setProgress(60); setStatusText("Vergleiche mit Training..."); }, 2400);
    setTimeout(() => { setProgress(85); setStatusText("Ergebnis berechnen..."); }, 3100);
    setTimeout(() => { setProgress(100); setPhase("done"); }, 3800);
  };

  const next = () => {
    setImgIdx(i => (i + 1) % VIZ_IMAGES.length);
    setPhase("idle");
    setProgress(0);
    setStatusText("");
  };

  return (
    <div>
      <p style={{ textAlign: "center", fontSize: 13, color: "#94a3b8", marginBottom: 16 }}>
        Schau wie Computer Vision funktioniert!
      </p>

      {/* Image + pixel overlay */}
      <div style={{ position: "relative", marginBottom: 16 }}>
        <div style={{
          textAlign: "center",
          padding: "24px",
          borderRadius: 18,
          background: "rgba(255,255,255,.04)",
          border: "1px solid rgba(255,255,255,.1)",
          overflow: "hidden",
          position: "relative",
        }}>
          <div style={{ fontSize: 80, position: "relative", zIndex: 2, filter: phase === "done" ? "none" : phase === "pixels" ? "blur(2px)" : "none", transition: "filter .5s" }}>
            {img.emoji}
          </div>

          {/* Pixel grid overlay */}
          {(phase === "pixels" || phase === "analyzing") && (
            <div style={{
              position: "absolute", inset: 0,
              display: "grid", gridTemplateColumns: "repeat(6,1fr)",
              opacity: phase === "analyzing" ? 0.4 : 0.7,
              transition: "opacity .8s",
            }}>
              {PIXEL_GRID.flat().map((c, i) => (
                <div key={i} style={{
                  background: c, opacity: 0.6,
                  transition: `all .4s ease ${i * 0.02}s`,
                }} />
              ))}
            </div>
          )}

          {phase === "done" && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(16,185,129,.12)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32 }}>✅</div>
                <div style={{ fontFamily: "'Fredoka One',sans-serif", fontSize: 22, color: "#6ee7b7" }}>
                  {img.label} erkannt!
                </div>
                <div style={{ fontSize: 14, color: "#10b981", fontWeight: 700 }}>{img.pct}% sicher</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RGB values hint */}
      {phase === "pixels" && (
        <div style={{ background: "rgba(255,255,255,.04)", borderRadius: 10, padding: "10px 12px", marginBottom: 12, display: "flex", gap: 10, justifyContent: "center" }}>
          {[["R", "235", "#f43f5e"], ["G", "89", "#10b981"], ["B", "12", "#3b82f6"]].map(([l, v, c]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#64748b" }}>{l}</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: c, fontFamily: "monospace" }}>{v}</div>
            </div>
          ))}
          <div style={{ fontSize: 12, color: "#475569", alignSelf: "center", marginLeft: 8 }}>← Pixelwerte</div>
        </div>
      )}

      {/* Analysis progress */}
      {(phase === "analyzing" || phase === "done") && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: "#94a3b8" }}>{statusText || "Fertig!"}</span>
            <span style={{ fontSize: 12, color: color, fontWeight: 800 }}>{progress}%</span>
          </div>
          <div style={{ height: 7, background: "rgba(255,255,255,.08)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg,${color},${color}aa)`, borderRadius: 4, transition: "width .5s ease" }} />
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        {phase === "idle" && (
          <button onClick={analyze} style={{ flex: 1, padding: "13px", borderRadius: 13, border: "none", background: `linear-gradient(135deg,${color},${color}bb)`, color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            🔍 Bild analysieren
          </button>
        )}
        {phase !== "idle" && (
          <button onClick={next} style={{ flex: 1, padding: "13px", borderRadius: 13, border: "none", background: `linear-gradient(135deg,${color},${color}bb)`, color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            🖼️ Anderes Bild
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Kapitel 5: KI & Programmieren ───────────────────────────────────────────
const CODE_PROMPTS = [
  {
    label: "Zähle von 1 bis 5",
    code: `for i in range(1, 6):\n    print(i)`,
    output: "1\n2\n3\n4\n5",
    time: "0.3 Sek.",
    humanTime: "5 Min.",
  },
  {
    label: "Sage Hallo auf Deutsch",
    code: `name = "Welt"\nprint(f"Hallo, {name}!")`,
    output: "Hallo, Welt!",
    time: "0.2 Sek.",
    humanTime: "3 Min.",
  },
  {
    label: "Zeichne ein Herz aus ★",
    code: `for row in [\n  " ★★  ★★ ",\n  "★★★★★★★",\n  " ★★★★★ ",\n  "  ★★★  ",\n  "   ★   ",\n]: print(row)`,
    output: " ★★  ★★ \n★★★★★★★\n ★★★★★ \n  ★★★  \n   ★   ",
    time: "0.4 Sek.",
    humanTime: "8 Min.",
  },
];

export function VisualizationCoding({ color }) {
  const [selected, setSelected] = useState(null);
  const [typed, setTyped] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [phase, setPhase] = useState("select"); // select | typing | run | done
  const intervalRef = useRef(null);

  const choose = (idx) => {
    setSelected(idx);
    setTyped("");
    setShowOutput(false);
    setPhase("typing");
    const code = CODE_PROMPTS[idx].code;
    let i = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      i++;
      setTyped(code.slice(0, i));
      if (i >= code.length) {
        clearInterval(intervalRef.current);
        setPhase("run");
      }
    }, 40);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const runCode = () => {
    setPhase("done");
    setShowOutput(true);
  };

  const reset = () => {
    setSelected(null);
    setTyped("");
    setShowOutput(false);
    setPhase("select");
  };

  const prompt = selected !== null ? CODE_PROMPTS[selected] : null;

  return (
    <div>
      <p style={{ fontSize: 13, color: "#94a3b8", marginBottom: 14, textAlign: "center" }}>
        Wähle einen Auftrag – KI schreibt sofort den Code! 💻
      </p>

      {/* Prompt buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {CODE_PROMPTS.map((p, i) => (
          <button key={i} onClick={() => choose(i)} style={{
            padding: "11px 14px", borderRadius: 11,
            border: `2px solid ${selected === i ? color : "rgba(255,255,255,.12)"}`,
            background: selected === i ? `${color}18` : "rgba(255,255,255,.04)",
            color: selected === i ? color : "#94a3b8",
            fontWeight: 700, fontSize: 13, cursor: "pointer", textAlign: "left", transition: "all .2s",
          }}>
            💬 "{p.label}"
          </button>
        ))}
      </div>

      {/* Terminal */}
      {selected !== null && (
        <div style={{
          background: "#0a0f1e", border: "1px solid rgba(255,255,255,.15)",
          borderRadius: 14, overflow: "hidden", marginBottom: 12,
        }}>
          {/* Terminal header */}
          <div style={{ background: "rgba(255,255,255,.06)", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
            {["#f43f5e", "#f59e0b", "#10b981"].map(c => (
              <div key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
            ))}
            <span style={{ fontSize: 11, color: "#475569", marginLeft: 8, fontFamily: "monospace" }}>python3 ki_code.py</span>
          </div>
          {/* Code area */}
          <div style={{ padding: "14px 16px", fontFamily: "monospace", fontSize: 13, color: "#10b981", minHeight: 80, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
            <span style={{ color: "#475569" }}>$ </span>
            {typed}
            {phase === "typing" && <span style={{ animation: "blink 1s infinite", display: "inline-block", width: 8, height: 13, background: "#10b981", verticalAlign: "text-bottom" }} />}
          </div>
          {/* Output area */}
          {showOutput && (
            <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", padding: "12px 16px", fontFamily: "monospace", fontSize: 13, color: "#e2e8f0", whiteSpace: "pre-wrap", animation: "fadeUp .4s ease" }}>
              {prompt.output}
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      {phase === "done" && (
        <div style={{ background: "rgba(16,185,129,.08)", border: "1px solid rgba(16,185,129,.25)", borderRadius: 12, padding: "12px 16px", marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#10b981" }}>🤖 {prompt.time}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>KI-Zeit</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#f59e0b" }}>👤 {prompt.humanTime}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>Mensch-Zeit</div>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 10 }}>
        {phase === "run" && (
          <button onClick={runCode} style={{ flex: 1, padding: "13px", borderRadius: 13, border: "none", background: `linear-gradient(135deg,#10b981,#059669)`, color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            ▶ Code ausführen!
          </button>
        )}
        {(phase === "done" || phase === "select") && (
          <button onClick={reset} style={{ flex: 1, padding: "13px", borderRadius: 13, border: "none", background: `linear-gradient(135deg,${color},${color}bb)`, color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
            🔄 Neuer Auftrag
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Kapitel 6: KI & die Zukunft ─────────────────────────────────────────────
const JOBS = [
  {
    emoji: "✍️", title: "Prompt Engineer",
    desc: "Experte für optimale KI-Anweisungen",
    tips: ["Lerne wie KI funktioniert", "Übe mit ChatGPT & Claude", "Schreibe präzise Beschreibungen"],
  },
  {
    emoji: "⚖️", title: "KI-Ethiker",
    desc: "Sorgt für faire und sichere KI",
    tips: ["Philosophie & Ethik lernen", "Verstehe Bias in Daten", "Setze dich für Fairness ein"],
  },
  {
    emoji: "📊", title: "Data Scientist",
    desc: "Analysiert riesige Datenmengen",
    tips: ["Python & Statistik lernen", "Kaggle-Competitions machen", "Mit Datensätzen spielen"],
  },
  {
    emoji: "🦾", title: "Robotik-Ingenieur",
    desc: "Baut und programmiert Roboter",
    tips: ["Lego Mindstorms ausprobieren", "Physik und Mathe üben", "Arduino & Raspberry Pi"],
  },
  {
    emoji: "🎨", title: "KI-Künstler",
    desc: "Erschafft Kunst mit KI-Tools",
    tips: ["Midjourney & DALL-E nutzen", "Eigenen Stil entwickeln", "Prompt-Schreiben üben"],
  },
  {
    emoji: "🔒", title: "KI-Sicherheits­experte",
    desc: "Schützt KI vor Missbrauch",
    tips: ["Cybersecurity-Grundlagen", "Hacken lernen (legal!)", "KI-Schwachstellen finden"],
  },
];

export function VisualizationZukunft({ color }) {
  const [flipped, setFlipped] = useState(new Set());

  const toggle = (i) => {
    setFlipped(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div>
      <p style={{ textAlign: "center", fontSize: 13, color: "#94a3b8", marginBottom: 16 }}>
        Tippe auf eine Karte um sie umzudrehen! 🔄
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
        {JOBS.map((job, i) => {
          const isFlipped = flipped.has(i);
          return (
            <div
              key={i}
              onClick={() => toggle(i)}
              style={{
                cursor: "pointer",
                perspective: 600,
                height: 140,
                animation: `fadeUp .4s ease ${i * 0.08}s both`,
              }}>
              <div style={{
                position: "relative", width: "100%", height: "100%",
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                transition: "transform .5s ease",
              }}>
                {/* Front */}
                <div style={{
                  position: "absolute", inset: 0,
                  backfaceVisibility: "hidden",
                  borderRadius: 16,
                  background: isFlipped ? "transparent" : `linear-gradient(135deg,${color}18,${color}08)`,
                  border: `2px solid ${isFlipped ? "transparent" : color + "40"}`,
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  padding: "12px 8px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 36, marginBottom: 6 }}>{job.emoji}</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "white", lineHeight: 1.3 }}>{job.title}</div>
                  <div style={{ fontSize: 10, color: "#64748b", marginTop: 4, lineHeight: 1.4 }}>{job.desc}</div>
                </div>
                {/* Back */}
                <div style={{
                  position: "absolute", inset: 0,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  borderRadius: 16,
                  background: `linear-gradient(135deg,${color}25,${color}10)`,
                  border: `2px solid ${color}60`,
                  display: "flex", flexDirection: "column",
                  justifyContent: "center",
                  padding: "12px 10px",
                }}>
                  <div style={{ fontSize: 10, color: color, fontWeight: 800, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Was du lernen kannst:</div>
                  {job.tips.map((tip, j) => (
                    <div key={j} style={{ fontSize: 10, color: "#cbd5e1", marginBottom: 3, display: "flex", alignItems: "flex-start", gap: 4 }}>
                      <span style={{ color: color, flexShrink: 0 }}>→</span> {tip}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{
        textAlign: "center", padding: "14px",
        borderRadius: 14,
        background: `linear-gradient(135deg,${color}15,${color}08)`,
        border: `1px solid ${color}30`,
      }}>
        <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>
          Du wächst mit KI auf –{" "}
          <strong style={{ color: "white" }}>das ist deine Chance! 🚀</strong>
        </p>
      </div>
    </div>
  );
}

// ─── Router ───────────────────────────────────────────────────────────────────
export function getVisualization(chapterId) {
  const map = {
    1: VisualizationKI,
    2: VisualizationLernen,
    3: VisualizationLLM,
    4: VisualizationBildKI,
    5: VisualizationCoding,
    6: VisualizationZukunft,
  };
  return map[chapterId] || null;
}
