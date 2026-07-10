import { useState } from "react";
import { renderMd, ProgBar } from "../App";

function PromptCard({ prompt, color }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div style={{ background:'#080d1c', borderRadius:14, border:`1px solid ${color}35`, padding:16, marginTop:10 }}>
      <p style={{ fontFamily:'monospace', fontSize:12.5, color:'#94fbc0', lineHeight:1.6, whiteSpace:'pre-wrap', marginBottom:12 }}>{prompt}</p>
      <button onClick={copy} style={{ padding:'9px 16px', borderRadius:10, border:'none', background: copied ? 'rgba(16,185,129,.2)' : `${color}22`, color: copied ? '#6ee7b7' : color, fontWeight:800, fontSize:13, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>
        {copied ? 'Kopiert! ✓' : '📋 Kopieren'}
      </button>
      <p style={{ fontSize:12, color:'#64748b', marginTop:10, lineHeight:1.5 }}>💡 Passe den Prompt an – ersetze die [PLATZHALTER] durch deine eigenen Ideen!</p>
    </div>
  );
}

function StepCheckbox({ checked, color }) {
  return (
    <span style={{
      width:24, height:24, borderRadius:7, flexShrink:0, marginTop:1,
      border:`2px solid ${checked ? color : 'rgba(255,255,255,.25)'}`,
      background: checked ? color : 'transparent',
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize:14, color:'#060d24', fontWeight:900, transition:'all .2s',
    }}>{checked ? '✓' : ''}</span>
  );
}

export function ProjectsView({ projects, levels, progress, onOpen }) {
  return (
    <div style={{ padding:'20px 16px', paddingBottom:100 }}>
      <div style={{
        borderRadius:22, background:'linear-gradient(135deg,rgba(245,158,11,.12),rgba(236,72,153,.08))',
        border:'1px solid rgba(245,158,11,.2)', padding:'22px 20px', marginBottom:24, textAlign:'center',
      }}>
        <div style={{ fontSize:48, marginBottom:8, animation:'float 3s ease-in-out infinite', filter:'drop-shadow(0 0 16px #f59e0b80)' }}>🛠️</div>
        <h2 style={{ fontFamily:"'Fredoka One',sans-serif", fontSize:28, color:'white', marginBottom:6 }}>Missionen</h2>
        <p style={{ color:'#64748b', fontSize:14 }}>Baue eigene Projekte mit Claude Code!</p>
      </div>

      {levels.map(lvl => {
        const lvlProjects = projects.filter(p => p.level === lvl.id);
        if (lvlProjects.length === 0) return null;
        return (
          <div key={lvl.id} style={{ marginBottom:28 }}>
            <p style={{ fontSize:15, fontWeight:900, color:'white', marginBottom:2 }}>{lvl.label}</p>
            <p style={{ fontSize:12, color:'#64748b', marginBottom:14 }}>{lvl.desc}</p>
            {lvlProjects.map((p, i) => {
              const prog = progress[p.id];
              const totalSteps = p.steps.length;
              const doneSteps = p.steps.filter((_, si) => prog?.steps?.[si]).length;
              const isDone = !!prog?.done;
              return (
                <button key={p.id} onClick={() => onOpen(p)} style={{
                  width:'100%', textAlign:'left', padding:18, borderRadius:18,
                  background: isDone ? `linear-gradient(135deg,${p.color}15,${p.color}08)` : 'rgba(255,255,255,.04)',
                  border:`1px solid ${isDone ? p.color + '45' : 'rgba(255,255,255,.08)'}`,
                  cursor:'pointer', marginBottom:12, transition:'all .25s',
                  animation:`fadeUp .4s ease ${i * .06}s both`,
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                    <div style={{ fontSize:32, width:50, height:50, borderRadius:14, background:`${p.color}18`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>{p.emoji}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:3, flexWrap:'wrap' }}>
                        <span style={{ fontSize:11, color:p.color, fontWeight:800, textTransform:'uppercase', letterSpacing:.5 }}>{p.duration}</span>
                        {isDone && <span style={{ fontSize:10, background:'rgba(16,185,129,.2)', color:'#10b981', padding:'2px 8px', borderRadius:10, fontWeight:800 }}>✓ {p.badge.emoji}</span>}
                        {p.type === 'familie' && <span style={{ fontSize:10, background:'rgba(168,85,247,.18)', color:'#c084fc', padding:'2px 8px', borderRadius:10, fontWeight:800 }}>👨‍👩‍👧‍👦 Gemeinsam-Mission</span>}
                      </div>
                      <p style={{ fontSize:15, fontWeight:900, color:'white', marginBottom:6, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p.title}</p>
                      <ProgBar val={doneSteps} max={totalSteps} color={p.color} h={6} />
                      <p style={{ fontSize:11, color:'#64748b', marginTop:5 }}>{doneSteps} von {totalSteps} Schritten</p>
                    </div>
                    <span style={{ color:p.color, fontSize:20, flexShrink:0 }}>›</span>
                  </div>
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export function ProjectView({ project, progress, onToggleStep, onToggleBonus, onComplete, onBack }) {
  const [justCompleted, setJustCompleted] = useState(false);
  const steps = progress?.steps || {};
  const bonusDone = !!progress?.bonus;
  const isDone = !!progress?.done;
  const totalSteps = project.steps.length;
  const doneSteps = project.steps.filter((_, i) => steps[i]).length;
  const allDone = doneSteps === totalSteps;
  const openCount = totalSteps - doneSteps;

  const complete = () => { onComplete(); setJustCompleted(true); };

  if (justCompleted) {
    return (
      <div style={{ padding:'20px 16px', paddingBottom:100, textAlign:'center' }}>
        <div style={{ position:'relative', height:60, marginBottom:6 }}>
          {['🎉', '✨', '🎊', '⭐', '🎉', '✨'].map((e, i) => (
            <span key={i} style={{
              position:'absolute', left:`${8 + i * 16}%`, fontSize:26,
              animation:`float ${1.6 + i * .2}s ease-in-out ${i * .15}s infinite`,
            }}>{e}</span>
          ))}
        </div>
        <div style={{ fontSize:80, marginBottom:14, animation:'pulse 2s ease-in-out infinite', filter:`drop-shadow(0 0 24px ${project.color}80)` }}>{project.badge.emoji}</div>
        <h2 style={{ fontFamily:"'Fredoka One',sans-serif", fontSize:24, color:'white', marginBottom:8 }}>Abzeichen verdient:</h2>
        <p style={{ color:project.color, fontSize:20, fontWeight:800, marginBottom:28 }}>{project.badge.name}!</p>
        <button onClick={onBack} style={{ width:'100%', padding:'15px', borderRadius:14, border:'none', background:project.color, color:'white', fontWeight:800, fontSize:16, cursor:'pointer', fontFamily:"'Fredoka One',sans-serif" }}>
          🏠 Zurück zur Übersicht
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding:'20px 16px', paddingBottom:110 }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
        <button onClick={onBack} style={{ background:'rgba(255,255,255,.08)', border:'none', color:'#94a3b8', padding:'8px 14px', borderRadius:10, cursor:'pointer', fontSize:18, fontWeight:800 }}>←</button>
        <p style={{ fontSize:11, color:'#475569', fontWeight:800, letterSpacing:.5, textTransform:'uppercase' }}>{project.levelLabel}</p>
      </div>

      <div style={{ textAlign:'center', marginBottom:24 }}>
        <div style={{ fontSize:60, marginBottom:10, display:'inline-block', animation:'float 3s ease-in-out infinite', filter:`drop-shadow(0 0 16px ${project.color}60)` }}>{project.emoji}</div>
        <h1 style={{ fontFamily:"'Fredoka One',sans-serif", fontSize:26, color:'white', marginBottom:4 }}>{project.title}</h1>
        <p style={{ color:'#64748b', fontSize:13 }}>{project.duration}</p>
        {project.type === 'familie' && <span style={{ display:'inline-block', marginTop:8, fontSize:11, background:'rgba(168,85,247,.18)', color:'#c084fc', padding:'4px 10px', borderRadius:10, fontWeight:800 }}>👨‍👩‍👧‍👦 Gemeinsam-Mission</span>}
      </div>

      <div style={{ background:'rgba(255,255,255,.055)', borderRadius:18, border:`1px solid ${project.color}20`, padding:22, marginBottom:16 }}>
        <div style={{ display:'flex', flexDirection:'column', gap:4 }}>{renderMd(project.briefing)}</div>
      </div>

      <div style={{ background:'rgba(255,255,255,.04)', borderRadius:16, border:'1px solid rgba(255,255,255,.08)', padding:18, marginBottom:24 }}>
        <p style={{ fontSize:13, fontWeight:900, color:'white', marginBottom:10 }}>🎓 Das lernst du</p>
        {project.learns.map((l, i) => (
          <p key={i} style={{ fontSize:13.5, color:'#cbd5e1', lineHeight:1.7, marginBottom:4 }}>• {l}</p>
        ))}
      </div>

      <p style={{ fontSize:11, color:'#475569', fontWeight:800, letterSpacing:.5, textTransform:'uppercase', marginBottom:10 }}>📋 Schritte · {doneSteps}/{totalSteps}</p>
      <ProgBar val={doneSteps} max={totalSteps} color={project.color} h={7} />

      <div style={{ marginTop:18, marginBottom:24 }}>
        {project.steps.map((step, i) => {
          const checked = !!steps[i];
          return (
            <div key={i} style={{
              background:'rgba(255,255,255,.04)', borderRadius:16,
              border: step.checkpoint ? `2px solid ${project.color}70` : '1px solid rgba(255,255,255,.08)',
              padding:16, marginBottom:12,
            }}>
              <div onClick={() => onToggleStep(i)} style={{ display:'flex', alignItems:'flex-start', gap:12, cursor:'pointer' }}>
                <StepCheckbox checked={checked} color={project.color} />
                <div style={{ flex:1 }}>
                  {step.checkpoint && <span style={{ display:'inline-block', marginBottom:6, fontSize:10, background:`${project.color}25`, color:project.color, padding:'2px 8px', borderRadius:8, fontWeight:800 }}>👨‍👧 Zeig-es-Checkpoint</span>}
                  <p style={{ fontSize:14.5, fontWeight:800, color: checked ? '#64748b' : 'white', textDecoration: checked ? 'line-through' : 'none' }}>{step.title}</p>
                </div>
              </div>
              <div style={{ marginTop:10, marginLeft:36 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:4 }}>{renderMd(step.text)}</div>
                {step.prompt && <PromptCard prompt={step.prompt} color={project.color} />}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background:'rgba(255,255,255,.04)', borderRadius:18, border:'1px solid rgba(255,255,255,.08)', padding:20, marginBottom:20 }}>
        <div onClick={() => onToggleBonus()} style={{ display:'flex', alignItems:'flex-start', gap:12, cursor:'pointer', marginBottom:10 }}>
          <StepCheckbox checked={bonusDone} color={project.color} />
          <p style={{ fontSize:14, fontWeight:900, color:'white' }}>⭐ Extra-Challenge · {project.bonus.title}</p>
        </div>
        <div style={{ marginLeft:36 }}>
          <div style={{ display:'flex', flexDirection:'column', gap:4 }}>{renderMd(project.bonus.text)}</div>
          {project.bonus.prompt && <PromptCard prompt={project.bonus.prompt} color={project.color} />}
          <p onClick={() => onToggleBonus()} style={{ fontSize:12, color: bonusDone ? '#10b981' : '#64748b', marginTop:10, fontWeight:700, cursor:'pointer' }}>
            {bonusDone ? '✓ Extra-Challenge geschafft' : 'Extra-Challenge geschafft'}
          </p>
        </div>
      </div>

      <div style={{ background:'rgba(255,255,255,.04)', borderRadius:18, border:'1px solid rgba(255,255,255,.08)', padding:20, marginBottom:24 }}>
        <p style={{ fontSize:14, fontWeight:900, color:'white', marginBottom:12 }}>🤔 Denk mal drüber nach</p>
        {project.reflect.map((q, i) => (
          <p key={i} style={{ fontSize:13.5, color:'#cbd5e1', lineHeight:1.7, marginBottom:8 }}>{i + 1}. {q}</p>
        ))}
      </div>

      {isDone ? (
        <p style={{ textAlign:'center', fontSize:14, color:'#10b981', fontWeight:800 }}>✅ Mission abgeschlossen! {project.badge.emoji} {project.badge.name}</p>
      ) : (
        <button
          onClick={complete}
          disabled={!allDone}
          style={{
            width:'100%', padding:'15px', borderRadius:14, border:'none',
            background: allDone ? project.color : 'rgba(255,255,255,.08)',
            color: allDone ? 'white' : '#475569', fontWeight:800, fontSize:16,
            cursor: allDone ? 'pointer' : 'default', fontFamily:"'Fredoka One',sans-serif",
          }}
        >
          {allDone ? 'Mission abschließen 🚀' : `Noch ${openCount} Schritte offen`}
        </button>
      )}
    </div>
  );
}
