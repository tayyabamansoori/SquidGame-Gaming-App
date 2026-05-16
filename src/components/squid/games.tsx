import { useEffect, useRef, useState } from 'react';
import { GuardSilhouette } from './shared';
import rlglBg from '@/assets/sq-rlgl-bg.jpg';
import dollImg from '@/assets/sq-rlgl-doll.png';
import runnerImg from '@/assets/sq-runner.png';
import bridgeBg from '@/assets/sq-bridge-bg.jpg';
import bridgePlayer from '@/assets/sq-bridge-player.png';
import marblesBg from '@/assets/sq-marbles-bg.jpg';
import tugBg from '@/assets/sq-tug-bg.jpg';
import tugGreen from '@/assets/sq-tug-green.png';
import tugRed from '@/assets/sq-tug-red.png';

type GameDone = (won: boolean, prize: number, message: string) => void;

const fmt = (n: number) => '₩' + n.toLocaleString();

export function TimerBar({ pct }: { pct: number }) {
  return (
    <div className="h-2 bg-card-dark border-pink-faint relative overflow-hidden">
      <div className="h-full transition-all duration-200" style={{ width: pct + '%', background: 'linear-gradient(90deg, #E91E8C, #ff5cb1)', boxShadow: '0 0 12px #E91E8C' }} />
    </div>
  );
}

function useTimer(seconds: number, onEnd: () => void, running = true) {
  const [remaining, setRemaining] = useState(seconds);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;
  useEffect(() => {
    if (!running) return;
    const start = Date.now();
    const id = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const r = Math.max(0, seconds - elapsed);
      setRemaining(r);
      if (r <= 0) { clearInterval(id); onEndRef.current(); }
    }, 100);
    return () => clearInterval(id);
  }, [seconds, running]);
  return remaining;
}

const fmtTime = (s: number) => {
  const m = Math.floor(s / 60); const r = Math.floor(s % 60);
  return `${m.toString().padStart(2,'0')}:${r.toString().padStart(2,'0')}`;
};

/* ============= RED LIGHT GREEN LIGHT ============= */
export function RedLightGreenLight({ onDone }: { onDone: GameDone }) {
  const [progress, setProgress] = useState(0);
  const [light, setLight] = useState<'green'|'red'>('green');
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState(false);
  const remaining = useTimer(30, () => { if (!done) { setDone(true); onDone(false, 0, 'TIME EXPIRED. THE DOLL SAW EVERYTHING.'); } }, !done);

  useEffect(() => {
    if (done) return;
    let cancelled = false;
    const next = () => {
      if (cancelled) return;
      const isGreen = light === 'green';
      const dur = isGreen ? 2000 + Math.random() * 3000 : 1500 + Math.random() * 1500;
      setTimeout(() => {
        if (cancelled) return;
        setLight((l) => {
          const nl = l === 'green' ? 'red' : 'green';
          if (nl === 'red') { setFlash(true); setTimeout(() => setFlash(false), 120); }
          return nl;
        });
        next();
      }, dur);
    };
    next();
    return () => { cancelled = true; };
  }, [done]);

  const run = () => {
    if (done) return;
    if (light === 'red') { setDone(true); onDone(false, 0, 'YOU MOVED. THE DOLL SAW. ELIMINATED.'); return; }
    setProgress(p => {
      const np = Math.min(100, p + 7);
      if (np >= 100) { setDone(true); setTimeout(() => onDone(true, 1_000_000, 'YOU REACHED THE LINE.'), 200); }
      return np;
    });
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code === 'Space') { e.preventDefault(); run(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [light, done]);

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] fade-up overflow-hidden">
      {/* cinematic bg */}
      <img src={rlglBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 pointer-events-none" style={{ background:'linear-gradient(180deg, rgba(5,5,8,0.65) 0%, rgba(5,5,8,0.5) 40%, rgba(5,5,8,0.95) 100%)' }} />
      {flash && <div className="fixed inset-0 z-[8500] flash-red pointer-events-none" />}

      <div className="relative z-10 p-4 md:p-6 max-w-6xl mx-auto">
        {/* Title row */}
        <div className="text-center mb-2">
          <h1 className="font-display text-3xl md:text-5xl tracking-[0.18em] text-white" style={{textShadow:'0 0 18px rgba(255,255,255,0.25)'}}>RED LIGHT, GREEN LIGHT</h1>
          <div className="font-hud text-pink text-xs mt-1" style={{letterSpacing:'0.3em'}}>GAME 1 OF 6</div>
        </div>

        {/* Top stats row */}
        <div className="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] gap-3 items-start mb-4">
          {/* Time card */}
          <div className="relative px-4 py-3" style={{background:'rgba(10,10,14,0.85)', border:'1px solid rgba(233,30,140,0.55)'}}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-[10px] text-white/70" style={{letterSpacing:'0.25em'}}>TIME REMAINING</div>
            <div className="font-mono-tech text-pink mt-1" style={{fontSize:42, lineHeight:1, textShadow:'0 0 14px #E91E8C'}}>{fmtTime(remaining)}</div>
            <div className="mt-2"><TimerBar pct={(remaining/30)*100} /></div>
          </div>

          <div className="hidden md:block w-[140px]" />

          {/* Prize card */}
          <div className="relative px-4 py-3 text-right" style={{background:'rgba(10,10,14,0.85)', border:'1px solid rgba(233,30,140,0.55)'}}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-[10px] text-white/70" style={{letterSpacing:'0.25em'}}>PRIZE</div>
            <div className="font-mono-tech text-gold mt-1" style={{fontSize:32, textShadow:'0 0 14px rgba(245,197,24,0.6)'}}>{fmt(1_000_000)}</div>
          </div>
        </div>

        {/* Doll + RED/GREEN sign */}
        <div className="relative flex items-center justify-center my-4 min-h-[260px] md:min-h-[320px]">
          <div className="relative" style={{width:'min(300px, 60vw)'}}>
            {/* halo */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{width:'105%', height:'105%', border:'3px solid #f5c518',
                boxShadow:'0 0 60px rgba(245,197,24,0.55), inset 0 0 30px rgba(245,197,24,0.25)'}} />
            <img src={dollImg} alt="Young-hee doll" className="relative w-full h-auto" style={{filter: light==='red' ? 'drop-shadow(0 0 30px rgba(229,57,53,0.5))' : 'drop-shadow(0 0 30px rgba(245,197,24,0.4))'}} />
          </div>

          {/* Big neon RED/GREEN LIGHT text on the right */}
          <div className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 text-right select-none">
            <div
              className="font-display leading-[0.85] tracking-tight"
              style={{
                fontSize:'clamp(48px, 9vw, 110px)',
                color: light==='red' ? '#ff2d2d' : '#3aff7a',
                textShadow: light==='red'
                  ? '0 0 14px #ff2d2d, 0 0 36px #ff2d2d, 0 0 70px rgba(255,45,45,0.6)'
                  : '0 0 14px #3aff7a, 0 0 36px #3aff7a, 0 0 70px rgba(58,255,122,0.6)',
              }}
            >
              {light==='red' ? <>RED<br/>LIGHT</> : <>GREEN<br/>LIGHT</>}
            </div>
          </div>
        </div>

        {/* Status pill */}
        <div className="text-center mb-3">
          <div
            className="inline-flex items-center gap-2 px-5 py-2 font-hud text-xs"
            style={{
              background:'rgba(10,10,14,0.85)',
              border:`1px solid ${light==='red' ? '#e53935' : '#3aff7a'}`,
              color: light==='red' ? '#ff5252' : '#3aff7a',
              letterSpacing:'0.25em',
              boxShadow: light==='red' ? '0 0 14px rgba(229,57,53,0.5)' : '0 0 14px rgba(58,255,122,0.4)',
            }}>
            {light==='red' ? '⚠ STOP MOVING!' : '▶ MOVE NOW!'}
          </div>
        </div>

        {/* Track panel */}
        <div className="relative px-4 pt-5 pb-3 mb-3" style={{background:'rgba(10,10,14,0.85)', border:'1px solid rgba(233,30,140,0.5)'}}>
          <span className="cb-tr"/><span className="cb-bl"/>
          <div className="relative h-20">
            {/* base line */}
            <div className="absolute inset-x-0 top-[60%] h-px" style={{background:'rgba(255,255,255,0.35)'}} />
            {/* tick marks */}
            <div className="absolute inset-x-0 top-[60%] flex justify-between">
              {Array.from({length:41}).map((_,i)=>(
                <div key={i} style={{width:1, height: i%10===0 ? 10 : 5, background:'rgba(255,255,255,0.5)'}} />
              ))}
            </div>
            {/* progress fill */}
            <div className="absolute top-[60%] left-0 h-[3px] -translate-y-[1px] transition-all"
              style={{width: progress+'%', background:'linear-gradient(90deg,#E91E8C,#ff5cb1)', boxShadow:'0 0 14px #E91E8C'}} />
            {/* runner */}
            <div className="absolute transition-all duration-200" style={{left:`calc(${progress}% - 28px)`, top:'5%', width:56, height:56}}>
              <img src={runnerImg} alt="" className="w-full h-full object-contain" style={{filter:'drop-shadow(0 4px 8px rgba(0,0,0,0.7))'}} />
            </div>
            {/* finish flag */}
            <div className="absolute right-0 top-[5%] text-2xl" style={{filter:'drop-shadow(0 0 6px rgba(255,255,255,0.4))'}}>🏁</div>
          </div>
          <div className="flex justify-between mt-2 font-mono-tech text-[10px] text-white/50">
            {[0,25,50,75,100].map(p => <span key={p}>{p}%</span>)}
          </div>
        </div>

        {/* Helper text */}
        <div className="text-center text-xs text-white/70 mb-4">
          Reach the finish line before time runs out. Move only on <span className="text-[#3aff7a]" style={{textShadow:'0 0 8px #3aff7a'}}>GREEN LIGHT</span>.
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-3 items-stretch">
          <div className="relative px-4 py-3 text-center" style={{background:'rgba(10,10,14,0.85)', border:'1px solid rgba(233,30,140,0.5)'}}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-[10px] text-white/70" style={{letterSpacing:'0.25em'}}>CURRENT SIGNAL</div>
            <div className={`font-display text-lg mt-1`} style={{color: light==='red' ? '#ff2d2d' : '#3aff7a', textShadow: light==='red' ? '0 0 10px #ff2d2d' : '0 0 10px #3aff7a'}}>
              {light==='red'?'RED LIGHT':'GREEN LIGHT'}
            </div>
            <div className="mt-2 mx-auto w-5 h-5 rounded-full" style={{background: light==='red'?'#ff2d2d':'#3aff7a', boxShadow: light==='red'?'0 0 18px #ff2d2d':'0 0 18px #3aff7a'}} />
          </div>

          <button onClick={run} className="relative font-display tracking-[0.1em] py-5 transition-transform hover:scale-[1.01] active:scale-[0.99]"
            style={{
              background:'linear-gradient(180deg, rgba(233,30,140,0.18), rgba(233,30,140,0.06))',
              border:'1.5px solid #E91E8C',
              color:'#ff7ec3',
              textShadow:'0 0 18px #E91E8C',
              boxShadow:'0 0 30px rgba(233,30,140,0.45), inset 0 0 30px rgba(233,30,140,0.2)',
            }}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <span style={{fontSize:'clamp(36px, 5vw, 56px)'}}>RUN!</span>
            <div className="font-hud text-[10px] mt-1 text-white/80" style={{letterSpacing:'0.3em'}}>PRESS SPACE OR CLICK</div>
          </button>

          <div className="relative px-4 py-3 text-center" style={{background:'rgba(10,10,14,0.85)', border:'1px solid rgba(233,30,140,0.5)'}}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-[10px] text-white/70" style={{letterSpacing:'0.25em'}}>SURVIVORS</div>
            <div className="font-mono-tech text-3xl text-pink mt-1" style={{textShadow:'0 0 12px #E91E8C'}}>187</div>
            <div className="text-pink text-lg">👤</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============= DALGONA HONEYCOMB ============= */
const SHAPES = ['triangle','circle','square','star'] as const;
type Shape = typeof SHAPES[number];

function ShapeSVG({ shape, size = 80, color = '#E91E8C' }: { shape: Shape; size?: number; color?: string }) {
  const s = size;
  if (shape === 'circle') return <svg width={s} height={s}><circle cx={s/2} cy={s/2} r={s/2-3} fill="none" stroke={color} strokeWidth="3" style={{filter:`drop-shadow(0 0 8px ${color})`}}/></svg>;
  if (shape === 'square') return <svg width={s} height={s}><rect x="3" y="3" width={s-6} height={s-6} fill="none" stroke={color} strokeWidth="3" style={{filter:`drop-shadow(0 0 8px ${color})`}}/></svg>;
  if (shape === 'star') return <svg width={s} height={s} viewBox="0 0 24 24"><polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" fill="none" stroke={color} strokeWidth="1.2" style={{filter:`drop-shadow(0 0 6px ${color})`}}/></svg>;
  return <svg width={s} height={s}><polygon points={`${s/2},3 ${s-3},${s-3} 3,${s-3}`} fill="none" stroke={color} strokeWidth="3" style={{filter:`drop-shadow(0 0 8px ${color})`}}/></svg>;
}

export function Dalgona({ onDone }: { onDone: GameDone }) {
  const [shape] = useState<Shape>(SHAPES[Math.floor(Math.random()*4)]);
  const [carves, setCarves] = useState(0);
  const [done, setDone] = useState(false);
  const remaining = useTimer(45, () => { if (!done) { setDone(true); onDone(false, 0, 'TIME RAN OUT. THE CANDY HARDENED.'); } }, !done);
  const crackRisk = Math.min(35, 5 + carves * 2);
  const progress = carves * 10;

  const carve = () => {
    if (done) return;
    const newCarves = carves + 1;
    if (newCarves > 3) {
      if (Math.random() * 100 < crackRisk) { setDone(true); onDone(false, 0, 'THE HONEYCOMB CRACKED. ELIMINATED.'); return; }
    }
    setCarves(newCarves);
    if (newCarves >= 10) { setDone(true); setTimeout(() => onDone(true, 2_000_000, 'PERFECT CARVE. YOU SURVIVE.'), 300); }
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code === 'Space') { e.preventDefault(); carve(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [carves, done]);

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] p-4 md:p-6 fade-up">
      <div className="text-center mb-6">
        <div className="font-display text-3xl md:text-5xl glow-white">DALGONA HONEYCOMB</div>
        <div className="font-hud text-pink text-xs mt-1">GAME 2 OF 6</div>
      </div>
      <div className="text-center mb-4">
        <div className="inline-block bg-card-dark border-pink px-4 py-2 corner-brackets relative font-hud text-xs"><span className="cb-tr"/><span className="cb-bl"/>
          <span className="text-pink">⚠</span> CARVE CAREFULLY. ONE WRONG MOVE AND IT CRACKS.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_260px] gap-4">
        {/* Left panel */}
        <div className="bg-card-dark border-pink p-4 corner-brackets relative space-y-4"><span className="cb-tr"/><span className="cb-bl"/>
          <div>
            <div className="font-hud text-[10px] text-pink">TIME REMAINING</div>
            <div className="font-mono-tech text-4xl text-pink" style={{textShadow:'0 0 12px #E91E8C'}}>{fmtTime(remaining)}</div>
            <div className="mt-2"><TimerBar pct={(remaining/45)*100} /></div>
          </div>
          <div className="text-center pt-2 border-t border-pink-faint">
            <div className="font-hud text-[10px] text-pink mb-2">YOUR SHAPE</div>
            <div className="flex justify-center"><ShapeSVG shape={shape} /></div>
          </div>
          <div className="pt-2 border-t border-pink-faint">
            <div className="font-hud text-[10px] text-pink">PROGRESS</div>
            <div className="font-mono-tech text-3xl text-pink">{progress}%</div>
            <div className="mt-2 h-2 bg-black border-pink-faint">
              <div className="h-full transition-all" style={{width: progress+'%', background:'#E91E8C', boxShadow:'0 0 8px #E91E8C'}} />
            </div>
          </div>
        </div>

        {/* Center candy */}
        <div className="flex flex-col items-center justify-center">
          <button onClick={carve} className="relative" style={{width:'min(360px,80vw)', height:'min(360px,80vw)'}}>
            <div className="absolute inset-0 rounded-full" style={{
              background: 'radial-gradient(circle at 35% 30%, #f4c068, #c8860a 50%, #6b4205)',
              boxShadow: '0 0 60px rgba(245,197,24,0.3), inset -20px -30px 60px rgba(0,0,0,0.6)',
              border: '6px solid #2a1810',
            }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <ShapeSVG shape={shape} size={180} color="#5a3805" />
              </div>
              {/* needle */}
              <div className="absolute" style={{top:'30%', right:'15%', width:4, height:120, background:'linear-gradient(#ddd,#888)', transform:'rotate(35deg)', transformOrigin:'top'}} />
            </div>
          </button>
          {/* carves counter */}
          <div className="mt-6 bg-card-dark border-pink p-3 corner-brackets relative"><span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-[10px] text-center text-white mb-2">CARVES MADE</div>
            <div className="flex gap-2">
              {Array.from({length:10}).map((_,i) => (
                <div key={i} className="text-center">
                  <div className="w-5 h-5 rounded-full" style={{background: i<carves?'#E91E8C':'#0d0d14', border:'1px solid rgba(233,30,140,0.4)', boxShadow: i<carves?'0 0 10px #E91E8C':'none'}} />
                  <div className="font-mono-tech text-[9px] text-muted mt-1">{i+1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="bg-card-dark border-pink p-4 corner-brackets relative space-y-4"><span className="cb-tr"/><span className="cb-bl"/>
          <div className="text-center">
            <div className="font-hud text-[10px] text-pink">POTENTIAL PRIZE</div>
            <div className="font-mono-tech text-2xl text-gold glow-gold">{fmt(2_000_000)}</div>
          </div>
          <div className="pt-2 border-t border-pink-faint">
            <div className="font-hud text-[10px] text-pink text-center mb-2">INSTRUCTIONS</div>
            <div className="text-xs text-white/80 space-y-2">
              <div>🖱️ <span className="font-mono-tech">CLICK</span> to carve</div>
              <div>⎵ <span className="font-mono-tech">SPACE</span> to carve</div>
            </div>
          </div>
          <div className="pt-2 border-t border-pink-faint text-center">
            <div className="font-hud text-[10px] text-pink">CRACK RISK</div>
            <div className="font-mono-tech text-3xl text-red-danger">{crackRisk}%</div>
            <div className="text-[10px] text-muted mt-1">(INCREASES AFTER EVERY CARVE)</div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end mt-6">
        <button className="btn-outline-red text-xs" onClick={() => onDone(false, 0, 'YOU GAVE UP. ELIMINATED.')}>GIVE UP</button>
        <div className="hidden md:block bg-card-dark border-pink px-4 py-2 corner-brackets relative font-hud text-xs"><span className="cb-tr"/><span className="cb-bl"/>
          <span className="text-pink">⚠</span> THE HONEYCOMB DOES NOT FORGIVE. FAILURE RESULTS IN <span className="text-red-danger">ELIMINATION</span>.
        </div>
        <button className="btn-outline-pink text-xs">? HOW TO PLAY ?</button>
      </div>
      <GuardSilhouette side="left" />
      <GuardSilhouette side="right" />
    </div>
  );
}

/* ============= MARBLES ============= */
function Marble({ color = 'teal', size = 56 }: { color?: 'teal' | 'red'; size?: number }) {
  const c = color === 'teal'
    ? 'radial-gradient(circle at 35% 30%, #b8f0ff 0%, #00b4d8 50%, #003a4a 100%)'
    : 'radial-gradient(circle at 35% 30%, #ffb8d8 0%, #c41e5a 50%, #4a0010 100%)';
  return <div style={{width:size, height:size, borderRadius:'50%', background: c, boxShadow: `0 4px 8px rgba(0,0,0,0.5), inset 0 -4px 8px rgba(0,0,0,0.3)`}} />;
}

function MarblePile({ count, color, flash }: { count: number; color: 'teal'|'red'; flash?: boolean }) {
  const positions = [
    {l:'30%',t:'30%'},{l:'55%',t:'25%'},{l:'42%',t:'48%'},
    {l:'20%',t:'52%'},{l:'62%',t:'52%'},{l:'35%',t:'70%'},
    {l:'58%',t:'70%'},{l:'48%',t:'22%'},{l:'25%',t:'72%'},
    {l:'68%',t:'38%'},
  ];
  const ringColor = color==='teal' ? '#22d3ee' : '#ff3a5f';
  const flashClass = flash ? (color==='teal' ? 'bowl-flash-teal' : 'bowl-flash-red') : '';
  const visible = positions.slice(0, Math.min(count,10));
  return (
    <div className={`relative mx-auto ${flashClass}`} style={{
      width:300, height:170, borderRadius:'50%',
      background: color==='teal'
        ? 'radial-gradient(ellipse at 50% 35%, rgba(34,211,238,0.28), rgba(34,211,238,0.06) 55%, rgba(0,0,0,0.75))'
        : 'radial-gradient(ellipse at 50% 35%, rgba(255,58,95,0.28), rgba(255,58,95,0.06) 55%, rgba(0,0,0,0.75))',
      border: `2px solid ${ringColor}`,
      boxShadow: `0 0 30px ${ringColor}55, inset 0 12px 30px rgba(0,0,0,0.55)`,
    }}>
      {/* inner rim highlight */}
      <div className="absolute inset-2 pointer-events-none" style={{
        borderRadius:'50%',
        background:`radial-gradient(ellipse at 50% 18%, ${color==='teal'?'rgba(180,240,255,0.35)':'rgba(255,200,210,0.3)'}, transparent 55%)`,
        mixBlendMode:'screen',
      }}/>
      {visible.map((p,i) => (
        <div
          key={`${count}-${i}`}
          className="absolute marble-bob"
          style={{
            left:p.l, top:p.t,
            transform:'translate(-50%,-50%)',
            animationDelay: `${(i%5)*0.18}s`,
          }}
        >
          <div className="marble-pop" style={{animationDelay:`${i*0.04}s`}}>
            <Marble color={color} size={48} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Marbles({ onDone }: { onDone: GameDone }) {
  const [round, setRound] = useState(1);
  const [you, setYou] = useState(10);
  const [opp, setOpp] = useState(10);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [ties, setTies] = useState(0);
  const [bet, setBet] = useState<number|null>(null);
  const [guess, setGuess] = useState<'odd'|'even'|null>(null);
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState<string>('');
  const [flashYou, setFlashYou] = useState(false);
  const [flashOpp, setFlashOpp] = useState(false);
  const [lastResult, setLastResult] = useState<'odd'|'even'|null>(null);
  const remaining = useTimer(120, () => finish(), !done);

  const finish = () => {
    if (done) return;
    setDone(true);
    if (you > opp) onDone(true, 3_000_000, 'YOU OUTPLAYED THE HOUSE.');
    else onDone(false, 0, 'YOU LOST EVERYTHING. ELIMINATED.');
  };

  const lockIn = () => {
    if (bet === null || guess === null || done) return;
    const oppBet = 1 + Math.floor(Math.random()*4);
    const total = bet + oppBet;
    const isOdd = total % 2 === 1;
    const playerWins = (guess === 'odd' && isOdd) || (guess === 'even' && !isOdd);
    setLastResult(isOdd ? 'odd' : 'even');
    setFlashYou(true); setFlashOpp(true);
    setTimeout(() => { setFlashYou(false); setFlashOpp(false); }, 720);
    if (playerWins) { setYou(y=>y+oppBet); setOpp(o=>o-oppBet); setWins(w=>w+1); setMsg(`Total ${total} ${isOdd?'ODD':'EVEN'} — YOU WON ${oppBet}`); }
    else { setYou(y=>y-bet); setOpp(o=>o+bet); setLosses(l=>l+1); setMsg(`Total ${total} ${isOdd?'ODD':'EVEN'} — YOU LOST ${bet}`); }
    setBet(null); setGuess(null);
    setTimeout(() => {
      const newYou = playerWins ? you+oppBet : you-bet;
      const newOpp = playerWins ? opp-oppBet : opp+bet;
      if (newYou <= 0) { setDone(true); onDone(false, 0, 'YOU LOST ALL YOUR MARBLES.'); return; }
      if (newOpp <= 0) { setDone(true); onDone(true, 3_000_000, 'YOU TOOK EVERYTHING.'); return; }
      if (round >= 10) finish();
      else setRound(r=>r+1);
      setLastResult(null);
    }, 1000);
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] p-4 md:p-6 fade-up overflow-hidden">
      <img src={marblesBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover opacity-90" />
      <div className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse at 50% 30%, rgba(0,0,0,0.2), rgba(0,0,0,0.85) 80%)'}}/>

      <div className="relative z-10">
        <div className="text-center mb-2">
          <div className="font-display text-3xl md:text-5xl text-white tracking-wider" style={{textShadow:'0 0 18px rgba(255,255,255,0.25)'}}>MARBLE ODDS &amp; EVENS</div>
          <div className="font-hud text-pink text-[11px] md:text-xs mt-2" style={{letterSpacing:'0.25em'}}>BET AGAINST THE HOUSE. LOSE ALL AND PERISH.</div>
        </div>

        <div className="max-w-3xl mx-auto mt-4 mb-6 relative">
          <div className="h-3 rounded-full overflow-hidden" style={{border:'1.5px solid #ff3a5f', background:'rgba(0,0,0,0.6)', boxShadow:'0 0 14px rgba(255,58,95,0.5)'}}>
            <div className="h-full" style={{width:`${(remaining/120)*100}%`, background:'linear-gradient(90deg,#ff3a5f,#ff7a9c)', boxShadow:'0 0 12px #ff3a5f'}}/>
          </div>
          <div className="absolute -top-1 right-2 font-mono-tech text-pink text-sm">{fmtTime(remaining)}</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[170px_1fr_220px] gap-5 items-start">
          {/* Left: ROUND / WINS / TIES */}
          <div className="relative p-4 space-y-4 corner-brackets" style={{border:'1px solid #E91E8C', background:'rgba(0,0,0,0.6)', boxShadow:'0 0 18px rgba(233,30,140,0.3)'}}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <div className="text-center"><div className="font-hud text-[10px] text-white/60" style={{letterSpacing:'0.2em'}}>ROUND</div><div className="font-mono-tech text-3xl text-pink mt-1">{round.toString().padStart(2,'0')}<span className="text-white/40 text-xl">/10</span></div></div>
            <div className="h-px" style={{background:'rgba(233,30,140,0.4)'}}/>
            <div className="text-center"><div className="font-hud text-[10px] text-white/60" style={{letterSpacing:'0.2em'}}>YOUR WINS</div><div className="font-mono-tech text-2xl text-teal mt-1">{wins.toString().padStart(2,'0')}</div></div>
            <div className="text-center"><div className="font-hud text-[10px] text-white/60" style={{letterSpacing:'0.2em'}}>OPPONENT WINS</div><div className="font-mono-tech text-2xl mt-1" style={{color:'#ff3a5f'}}>{losses.toString().padStart(2,'0')}</div></div>
            <div className="text-center"><div className="font-hud text-[10px] text-white/60" style={{letterSpacing:'0.2em'}}>TIES</div><div className="font-mono-tech text-2xl text-gold mt-1">{ties.toString().padStart(2,'0')}</div></div>
          </div>

          {/* Center */}
          <div className="space-y-4">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="text-center">
                <div className="font-hud text-xs text-teal mb-3" style={{letterSpacing:'0.3em', textShadow:'0 0 10px #22d3ee'}}>YOUR MARBLES</div>
                <MarblePile count={you} color="teal" flash={flashYou} />
                <div className="font-mono-tech text-3xl text-teal mt-3" style={{textShadow:'0 0 10px #22d3ee'}}>{you.toString().padStart(2,'0')}</div>
              </div>
              <div className="font-display text-3xl text-white/80 px-1">VS</div>
              <div className="text-center">
                <div className="font-hud text-xs mb-3" style={{color:'#ff3a5f', letterSpacing:'0.3em', textShadow:'0 0 10px #ff3a5f'}}>OPPONENT MARBLES</div>
                <MarblePile count={opp} color="red" flash={flashOpp} />
                <div className="font-mono-tech text-3xl mt-3" style={{color:'#ff3a5f', textShadow:'0 0 10px #ff3a5f'}}>{opp.toString().padStart(2,'0')}</div>
              </div>
            </div>

            {msg && <div className="text-center font-hud text-xs text-pink">{msg}</div>}

            {/* SELECT YOUR BET panel with notched corners */}
            <div className="relative px-6 py-4 mx-auto max-w-xl" style={{
              border:'1.5px solid rgba(34,211,238,0.55)', background:'rgba(0,0,0,0.55)',
              borderRadius:24, boxShadow:'0 0 18px rgba(34,211,238,0.25)',
            }}>
              <div className="text-center font-hud text-[11px] text-white/80 mb-3" style={{letterSpacing:'0.3em'}}>SELECT YOUR BET</div>
              <div className="flex justify-center gap-4">
                {[1,2,3,4,5].map(n => {
                  const sel = bet===n;
                  const filled = n<=you;
                  return (
                    <button key={n} onClick={() => filled && setBet(n)} disabled={!filled} className="text-center group">
                      <div className="mx-auto rounded-full" style={{
                        width:52, height:52,
                        background: filled
                          ? (sel
                              ? 'radial-gradient(circle at 35% 30%, #c8f6ff, #22d3ee 55%, #06414f)'
                              : 'radial-gradient(circle at 35% 30%, #9be8f5, #1aa6c2 60%, #07303a)')
                          : 'radial-gradient(circle at 35% 30%, #1c1c24, #08080c)',
                        border: sel ? '2px solid #ff3a5f' : '1.5px solid rgba(34,211,238,0.5)',
                        boxShadow: sel ? '0 0 22px #ff3a5f, inset 0 0 8px rgba(0,0,0,0.5)' : (filled?'0 0 10px rgba(34,211,238,0.4)':'none'),
                        opacity: filled?1:0.45,
                        transition:'all 200ms',
                      }}/>
                      <div className="font-mono-tech text-xs mt-1 text-white/70">{n}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PREDICT THE TOTAL */}
            <div>
              <div className="text-center font-hud text-[11px] text-white/80 mb-3" style={{letterSpacing:'0.3em'}}>PREDICT THE TOTAL</div>
              <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto">
                {(['odd','even'] as const).map(opt => {
                  const isOdd = opt==='odd';
                  const baseColor = isOdd ? '#22d3ee' : '#ff3a5f';
                  const sel = guess===opt;
                  const hit = lastResult===opt;
                  return (
                    <button key={opt} onClick={()=>setGuess(opt)} className="py-3 font-display text-2xl tracking-[0.35em] transition-all" style={{
                      borderRadius:14,
                      border: hit?`2px solid #f5c518`:(sel?`2px solid ${baseColor}`:`1.5px solid ${baseColor}80`),
                      color: hit?'#f5c518':baseColor,
                      background: hit?'rgba(245,197,24,0.18)':(sel?`${baseColor}1f`:'rgba(0,0,0,0.55)'),
                      boxShadow: hit
                        ? '0 0 32px rgba(245,197,24,0.85), inset 0 0 18px rgba(245,197,24,0.25)'
                        : (sel?`0 0 20px ${baseColor}8c, inset 0 0 14px ${baseColor}26`:`0 0 8px ${baseColor}33`),
                      transform: hit?'scale(1.04)':'scale(1)',
                    }}>{opt.toUpperCase()}</button>
                  );
                })}
              </div>
              <button onClick={lockIn} disabled={bet===null||guess===null}
                className="block mx-auto mt-4 py-3 px-12 font-display text-lg tracking-[0.35em] disabled:opacity-40"
                style={{
                  borderRadius:14,
                  border:'1.5px solid rgba(255,255,255,0.35)',
                  color:'rgba(255,255,255,0.85)',
                  background:'rgba(0,0,0,0.6)',
                  boxShadow: bet!==null&&guess!==null ? '0 0 18px rgba(233,30,140,0.5)' : 'none',
                }}>LOCK IN BET</button>
            </div>
          </div>

          {/* Right: HOW TO PLAY */}
          <div className="relative p-4 corner-brackets" style={{border:'1px solid #E91E8C', background:'rgba(0,0,0,0.6)', boxShadow:'0 0 18px rgba(233,30,140,0.3)'}}>
            <span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-xs text-pink text-center mb-3" style={{letterSpacing:'0.3em'}}>HOW TO PLAY</div>
            <ol className="text-[11px] text-white/80 space-y-2 list-decimal pl-4 leading-snug">
              <li>Select how many marbles to bet (1-5)</li>
              <li>Choose ODD or EVEN</li>
              <li>Opponent bets randomly</li>
              <li>Win and take their marbles</li>
              <li>First to 0 marbles loses</li>
            </ol>
          </div>
        </div>

        {/* Bottom corners: pot + your marbles */}
        <div className="grid grid-cols-2 gap-4 mt-8 max-w-6xl mx-auto">
          <div className="px-4 py-3 inline-block" style={{border:'1.5px solid #f5c518', borderRadius:8, background:'rgba(0,0,0,0.65)', boxShadow:'0 0 14px rgba(245,197,24,0.35)'}}>
            <div className="font-hud text-[10px] text-gold" style={{letterSpacing:'0.25em'}}>TOTAL MARBLES IN POT</div>
            <div className="font-mono-tech text-gold text-2xl mt-1">₩ {(1_750_000 + round*50000).toLocaleString()}</div>
          </div>
          <div className="px-4 py-3 justify-self-end" style={{border:'1.5px solid #22d3ee', borderRadius:8, background:'rgba(0,0,0,0.65)', boxShadow:'0 0 14px rgba(34,211,238,0.35)'}}>
            <div className="font-hud text-[10px] text-teal" style={{letterSpacing:'0.25em'}}>YOUR MARBLES</div>
            <div className="font-mono-tech text-teal text-2xl mt-1">{you.toString().padStart(2,'0')}</div>
          </div>
        </div>
      </div>

      <GuardSilhouette side="right" />
    </div>
  );
}

/* ============= GLASS BRIDGE ============= */
export function GlassBridge({ onDone }: { onDone: GameDone }) {
  const [stage, setStage] = useState(0); // 0..7
  const [lives, setLives] = useState(3);
  const [done, setDone] = useState(false);
  const [breaking, setBreaking] = useState<{row:number, side:'left'|'right'} | null>(null);
  const [revealed, setRevealed] = useState<Record<number, 'left'|'right'>>({});
  const safeRef = useRef<('left'|'right')[]>(Array.from({length:8}, () => Math.random()<0.5?'left':'right'));
  const remaining = useTimer(180, () => { if (!done) { setDone(true); onDone(false, 0, 'TIME ENDED. THE GLASS WON.'); } }, !done);
  const [stress, setStress] = useState(20);
  const [noise, setNoise] = useState(15);
  const [scanner, setScanner] = useState(50);
  const teammates = Math.max(0, 3 - (8 - (8 - stage)) + 0); // simple: starts 3, decreases as lives lost
  const teammatesLeft = lives;
  useEffect(() => {
    const id = setInterval(() => {
      setScanner(s => Math.max(10, Math.min(95, s + (Math.random()*30-15))));
      setNoise(n => Math.max(5, Math.min(95, n + (Math.random()*16-8))));
    }, 600);
    return () => clearInterval(id);
  }, []);
  const safeChance = Math.max(0, Math.round(((8-stage)/8) * 70 + 10));

  const choose = (side: 'left'|'right') => {
    if (done) return;
    const safe = safeRef.current[stage];
    setRevealed(r => ({...r, [stage]: safe}));
    if (side === safe) {
      setStress(s => Math.max(5, s - 4));
      if (stage >= 7) { setDone(true); setTimeout(() => onDone(true, 5_000_000, 'YOU CROSSED THE BRIDGE.'), 400); }
      else setStage(s => s+1);
    } else {
      setBreaking({row: stage, side});
      setStress(s => Math.min(100, s + 28));
      setTimeout(() => {
        setBreaking(null);
        const nl = lives - 1;
        setLives(nl);
        if (nl <= 0) { setDone(true); onDone(false, 0, 'THE GLASS SHATTERED. ELIMINATED.'); }
        else setStage(s => s+1);
      }, 600);
    }
  };

  return (
    <BridgeScene
      stage={stage} lives={lives} done={done} breaking={breaking} revealed={revealed}
      remaining={remaining} stress={stress} scanner={scanner} noise={noise}
      safeChance={safeChance} teammates={teammatesLeft} choose={choose}
    />
  );
}

function BridgeScene(props: {
  stage:number; lives:number; done:boolean;
  breaking:{row:number,side:'left'|'right'}|null; revealed:Record<number,'left'|'right'>;
  remaining:number; stress:number; scanner:number; noise:number;
  safeChance:number; teammates:number;
  choose:(s:'left'|'right')=>void;
}) {
  const { stage, lives, remaining, stress, scanner, noise, safeChance, teammates, choose, breaking } = props;
  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] overflow-hidden fade-up text-white" style={{fontFamily:"'Press Start 2P','VT323',monospace"}}>
      <img src={bridgeBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 pointer-events-none" style={{background:'linear-gradient(180deg, rgba(5,5,10,0.55) 0%, rgba(5,5,10,0.25) 35%, rgba(5,5,10,0.85) 100%)'}}/>

      {/* Top-left: SQUID GAME mini logo + player number */}
      <div className="absolute top-3 left-3 md:top-5 md:left-6 z-10">
        <div className="font-mono-tech leading-none" style={{fontSize:'clamp(22px,3vw,34px)', color:'#fff', textShadow:'0 0 18px rgba(233,30,140,0.6)'}}>
          SQU<span style={{color:'#E91E8C'}}>I</span>D<br/>GAM<span style={{color:'#E91E8C'}}>E</span>
        </div>
        <div className="mt-2 text-[10px] md:text-xs text-white/80" style={{letterSpacing:'0.15em'}}>Player Number: <span className="text-pink">731</span></div>
      </div>

      {/* Top-center: Timer + Title + remaining steps */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 text-center">
        <div className="text-teal text-base md:text-2xl" style={{textShadow:'0 0 12px rgba(0,224,255,0.7)'}}>TIMER: {fmtTime(remaining)}</div>
        <div className="text-[10px] md:text-xs text-white/80 mt-1" style={{letterSpacing:'0.2em'}}>GLASS BRIDGE</div>
        <div className="text-[10px] md:text-xs text-white/60 mt-0.5">Remaining Steps: <span className="text-white">{8-stage}</span></div>
      </div>

      {/* Top-right: hearts + prize + stress */}
      <div className="absolute top-3 right-3 md:top-5 md:right-6 z-10 w-[200px] md:w-[260px]">
        <div className="flex justify-end gap-1 text-lg" style={{color:'#ff3a5f', filter:'drop-shadow(0 0 6px #ff3a5f)'}}>
          {Array.from({length:4}).map((_,i)=> <span key={i}>{i<lives?'♥':'♡'}</span>)}
        </div>
        <div className="mt-2 px-2 py-1 text-[11px] md:text-sm flex items-center justify-between" style={{border:'1px solid rgba(233,30,140,0.6)', background:'rgba(0,0,0,0.55)'}}>
          <span className="text-white/70">Prize:</span>
          <span className="text-gold font-mono-tech" style={{textShadow:'0 0 8px rgba(245,197,24,0.7)'}}>₩ 45,600,000,000</span>
        </div>
        <div className="mt-2 px-2 py-1" style={{border:'1px solid rgba(233,30,140,0.6)', background:'rgba(0,0,0,0.55)'}}>
          <div className="text-[10px] text-white/80 mb-1">STRESS</div>
          <Bar value={stress} from="#22d3ee" to="#ff3a5f" />
        </div>
      </div>

      {/* Left side: Objective */}
      <div className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-[200px] md:w-[230px] p-3 md:p-4" style={{border:'1px solid #E91E8C', background:'rgba(0,0,0,0.65)', boxShadow:'0 0 18px rgba(233,30,140,0.35)'}}>
        <div className="flex items-center gap-2 text-pink text-[11px] md:text-sm mb-2">
          <span className="px-1.5 py-0.5" style={{border:'1px solid #E91E8C'}}>?</span>
          <span style={{letterSpacing:'0.15em'}}>OBJECTIVE:</span>
        </div>
        <div className="text-[10px] md:text-[11px] text-white/85 leading-relaxed" style={{lineHeight:1.7}}>Choose the correct glass panels to survive.</div>
        <div className="mt-3">
          <div className="text-[9px] md:text-[10px] text-white/70 mb-1">Safe jump chance %</div>
          <Bar value={safeChance} from="#22d3ee" to="#7df9ff" />
        </div>
        <div className="mt-3 text-[10px] md:text-[11px] text-white/85">Remaining teammates</div>
        <div className="text-teal text-base">👥 {teammates}</div>
      </div>

      {/* Right side: Danger meter / Glass scanner / Noise */}
      <div className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-[220px] md:w-[250px] p-3 md:p-4" style={{border:'1px solid #E91E8C', background:'rgba(0,0,0,0.65)', boxShadow:'0 0 18px rgba(233,30,140,0.35)'}}>
        <div className="flex justify-end mb-1"><span className="text-[12px]" style={{color:'#ff3a5f'}}>⚠</span></div>
        <div className="text-center text-[10px] md:text-[11px] mb-2 px-2 py-1" style={{color:'#ff3a5f', border:'1px solid #ff3a5f', background:'rgba(255,58,95,0.08)'}}>Danger meter</div>
        <div className="text-[10px] md:text-[11px] text-white/85 mb-1">Glass stability scanner</div>
        <div className="h-6 mb-3 relative" style={{border:'1px solid rgba(34,211,238,0.6)', background:'rgba(0,0,0,0.6)'}}>
          <svg viewBox="0 0 100 24" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <polyline points={Array.from({length:20}).map((_,i)=>`${i*5},${12+Math.sin((i+scanner/10))*8}`).join(' ')} fill="none" stroke="#22d3ee" strokeWidth="1.2" style={{filter:'drop-shadow(0 0 3px #22d3ee)'}}/>
          </svg>
          <div className="absolute top-0 bottom-0" style={{left:`${scanner}%`, width:1, background:'#fff', boxShadow:'0 0 6px #fff'}}/>
        </div>
        <div className="text-[10px] md:text-[11px] text-white/85 mb-1">Noise level warning</div>
        <Bar value={noise} from="#f5c518" to="#ff3a5f" />
      </div>

      {/* Center: Player + glass panels visualization */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10" style={{bottom:'24%'}}>
        <div className="flex gap-3 mb-2 justify-center">
          {(['left','right'] as const).map(side => {
            const isBroken = breaking?.side === side;
            return (
              <div key={side} className={isBroken?'shake':''} style={{
                width:120, height:46,
                background: isBroken? 'rgba(229,57,53,0.35)' : (side==='left' ? 'rgba(34,211,238,0.18)' : 'rgba(233,30,140,0.18)'),
                border: `1.5px solid ${isBroken ? '#ff3a5f' : (side==='left' ? '#22d3ee' : '#E91E8C')}`,
                boxShadow: `0 0 18px ${isBroken? '#ff3a5f' : (side==='left'? '#22d3ee':'#E91E8C')}`,
                position:'relative', overflow:'hidden',
              }}>
                {isBroken && <div className="absolute inset-0" style={{background:'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.55) 5px, rgba(0,0,0,0.55) 6px)'}}/>}
              </div>
            );
          })}
        </div>
        <img src={bridgePlayer} alt="" className="mx-auto select-none" style={{height:140, imageRendering:'pixelated', filter:'drop-shadow(0 8px 18px rgba(0,0,0,0.7))'}} />
      </div>

      {/* Bottom controls */}
      <div className="absolute left-3 md:left-6 bottom-4 z-10 text-[10px] md:text-[11px] text-white/85 leading-relaxed">
        <div className="text-pink mb-1" style={{letterSpacing:'0.15em'}}>Controls:</div>
        <div>Space = Jump</div>
        <div>Shift = Balance</div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-4 z-10 flex gap-3 md:gap-6">
        <button onClick={()=>choose('left')} className="px-6 md:px-10 py-3 md:py-4 text-sm md:text-lg" style={{
          color:'#22d3ee', border:'2px solid #22d3ee', background:'rgba(0,0,0,0.65)',
          boxShadow:'0 0 18px rgba(34,211,238,0.55), inset 0 0 18px rgba(34,211,238,0.15)',
          letterSpacing:'0.15em',
        }}>LEFT PANEL</button>
        <button onClick={()=>choose('right')} className="px-6 md:px-10 py-3 md:py-4 text-sm md:text-lg" style={{
          color:'#ff7ac8', border:'2px solid #E91E8C', background:'rgba(0,0,0,0.65)',
          boxShadow:'0 0 18px rgba(233,30,140,0.55), inset 0 0 18px rgba(233,30,140,0.15)',
          letterSpacing:'0.15em',
        }}>RIGHT PANEL</button>
      </div>

      <div className="absolute right-3 md:right-6 bottom-4 z-10 flex items-center gap-2 px-3 py-2 text-[10px] md:text-[11px]" style={{
        color:'#ff3a5f', border:'1.5px solid #ff3a5f', background:'rgba(0,0,0,0.65)',
        boxShadow:'0 0 14px rgba(255,58,95,0.4)', letterSpacing:'0.1em',
      }}>
        <span style={{fontSize:14}}>☠</span>
        <div className="leading-tight text-right">WRONG STEP =<br/>ELIMINATION</div>
      </div>
    </div>
  );
}

function Bar({ value, from, to }: { value:number; from:string; to:string }) {
  return (
    <div className="h-2.5 w-full" style={{border:'1px solid rgba(255,255,255,0.25)', background:'rgba(0,0,0,0.55)'}}>
      <div className="h-full" style={{width:`${Math.max(0,Math.min(100,value))}%`, background:`linear-gradient(90deg, ${from}, ${to})`, boxShadow:`0 0 8px ${to}`}}/>
    </div>
  );
}

/* ============= TUG OF WAR ============= */
export function TugOfWar({ onDone }: { onDone: GameDone }) {
  // power 0..100; 50 = center. Higher = your team winning (rope shifts left).
  const [power, setPower] = useState(50);
  const [done, setDone] = useState(false);
  const [pulling, setPulling] = useState(false);
  const powerRef = useRef(50); powerRef.current = power;
  const remaining = useTimer(90, () => {
    if (done) return;
    setDone(true);
    if (powerRef.current >= 55) onDone(true, 4_000_000, 'YOU HELD THE LINE.');
    else onDone(false, 0, 'YOUR GRIP FAILED.');
  }, !done);

  // enemy constantly pulls back
  useEffect(() => {
    if (done) return;
    const id = setInterval(() => {
      setPower(p => {
        const np = Math.max(0, p - 1.1);
        if (np <= 2) { setDone(true); setTimeout(() => onDone(false, 0, 'YOU FELL INTO THE PIT.'), 150); }
        return np;
      });
    }, 110);
    return () => clearInterval(id);
  }, [done]);

  const pull = () => {
    if (done) return;
    setPulling(true);
    setTimeout(() => setPulling(false), 140);
    setPower(p => {
      const np = Math.min(100, p + 3.2);
      if (np >= 98) { setDone(true); setTimeout(() => onDone(true, 4_000_000, 'YOU PULLED THEM OVER.'), 200); }
      return np;
    });
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.code === 'Space') { e.preventDefault(); pull(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [done]);

  // rope offset: power 50 -> 0; 100 -> -14%; 0 -> +14%
  const ropeShift = ((50 - power) / 50) * 14;
  const dangerLow = power < 25;
  const dangerHigh = power > 75;

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] fade-up overflow-hidden">
      {/* Background scene */}
      <img src={tugBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0" style={{background:'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.25) 65%, rgba(0,0,0,0.85) 100%)'}}/>
      {dangerLow && <div className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(circle at center, transparent 40%, rgba(229,57,53,0.35) 100%)'}}/>}

      <div className="relative z-10 px-4 md:px-8 pt-6 pb-8">
        {/* Title */}
        <div className="text-center">
          <div className="flex justify-center gap-3 text-pink text-lg" aria-hidden>
            <span>○</span><span>△</span><span>□</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-white tracking-wider mt-1" style={{
            textShadow:'0 0 30px rgba(255,255,255,0.25), 4px 4px 0 rgba(0,0,0,0.7)',
            letterSpacing:'0.08em',
          }}>TUG OF WAR</h1>
          <div className="mt-2 font-hud text-white/85 text-sm tracking-[0.35em]">PULL TOGETHER.</div>
          <div className="font-hud text-pink text-sm tracking-[0.35em]" style={{textShadow:'0 0 12px rgba(233,30,140,0.7)'}}>DON'T FALL.</div>

          {/* Digital timer */}
          <div className="inline-block mt-3 px-5 py-1.5" style={{
            background:'#0a0a10',
            border:'2px solid #1a1a25',
            boxShadow:'inset 0 0 14px rgba(0,0,0,0.9), 0 0 12px rgba(229,57,53,0.4)',
            borderRadius:6,
          }}>
            <span className="font-mono-tech text-2xl" style={{color:'#ff2a3a', textShadow:'0 0 10px #ff2a3a', letterSpacing:'0.15em'}}>
              {fmtTime(remaining)}
            </span>
          </div>
        </div>

        {/* Arena */}
        <div className="relative mx-auto mt-6 max-w-6xl" style={{height:'min(46vh, 360px)'}}>
          {/* center marker line on platform */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[18%] w-1 h-12 bg-white/70" style={{boxShadow:'0 0 8px rgba(255,255,255,0.6)'}}/>

          {/* Green team (left) */}
          <div
            className={`absolute bottom-[14%] ${pulling?'rope-shake':''}`}
            style={{
              left:`calc(6% + ${ropeShift}%)`,
              height:'72%',
              transition:'left 200ms cubic-bezier(.34,1.56,.64,1)',
            }}
          >
            <img src={tugGreen} alt="Green team" className="h-full w-auto" style={{filter:'drop-shadow(0 8px 14px rgba(0,0,0,0.7))'}} />
          </div>

          {/* Red guards (right) */}
          <div
            className={`absolute bottom-[14%] ${pulling?'rope-shake':''}`}
            style={{
              right:`calc(6% - ${ropeShift}%)`,
              height:'72%',
              transition:'right 200ms cubic-bezier(.34,1.56,.64,1)',
            }}
          >
            <img src={tugRed} alt="Red guards" className="h-full w-auto" style={{filter:'drop-shadow(0 8px 14px rgba(0,0,0,0.7))'}} />
          </div>

          {/* Center ribbon indicator */}
          <div
            className="absolute top-[40%]"
            style={{
              left:`calc(50% + ${ropeShift}%)`,
              transform:'translate(-50%,-50%)',
              transition:'left 200ms cubic-bezier(.34,1.56,.64,1)',
            }}
          >
            <div style={{width:14, height:24, background:'#E91E8C', clipPath:'polygon(0 0,100% 0,100% 70%,50% 100%,0 70%)', boxShadow:'0 0 14px rgba(233,30,140,0.9)'}}/>
          </div>
        </div>

        {/* Power bar */}
        <div className="max-w-3xl mx-auto mt-4">
          <div className="flex justify-between font-hud text-[11px] tracking-[0.25em] mb-1">
            <span className="text-teal" style={{textShadow:'0 0 8px #00b4d8'}}>YOUR PULL {Math.round(power)}%</span>
            <span className="text-red-danger" style={{textShadow:'0 0 8px #e53935'}}>OPPONENT {100-Math.round(power)}%</span>
          </div>
          <div className="h-4 relative overflow-hidden" style={{
            border:'1.5px solid rgba(255,255,255,0.25)',
            background:'rgba(0,0,0,0.7)',
            borderRadius:4,
            boxShadow:'inset 0 0 8px rgba(0,0,0,0.8)',
          }}>
            <div className="absolute inset-y-0 left-0 transition-all duration-150" style={{
              width:`${power}%`,
              background:'linear-gradient(90deg, #00b4d8 0%, #22d3ee 100%)',
              boxShadow:'0 0 14px #00b4d8',
            }}/>
            <div className="absolute inset-y-0 right-0 transition-all duration-150" style={{
              width:`${100-power}%`,
              background:'linear-gradient(270deg, #e53935 0%, #ff5c5c 100%)',
              boxShadow:'0 0 14px #e53935',
            }}/>
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/80"/>
          </div>
        </div>

        {/* PULL button */}
        <div className="text-center mt-5">
          <button onClick={pull} className={`btn-pink ${dangerLow?'shake':''}`} style={{
            fontSize:'clamp(22px,3.5vw,36px)',
            padding:'16px 64px',
            boxShadow: dangerLow
              ? '0 0 50px rgba(229,57,53,0.95), inset 0 0 20px rgba(229,57,53,0.4)'
              : (dangerHigh ? '0 0 50px rgba(34,211,238,0.85)' : '0 0 30px rgba(233,30,140,0.6)'),
            background: dangerLow ? '#e53935' : '#E91E8C',
          }}>PULL!</button>
          <div className="font-hud text-[10px] text-white/60 mt-2 tracking-[0.3em]">PRESS SPACE OR CLICK — REPEATEDLY</div>
        </div>

        {/* Bottom info cards (matching reference) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-5xl mx-auto mt-5">
          {/* YOUR TEAM */}
          <div className="relative px-4 py-3" style={{
            border:'1.5px solid rgba(34,197,94,0.7)',
            background:'rgba(0,0,0,0.75)',
            boxShadow:'0 0 18px rgba(34,197,94,0.35), inset 0 0 12px rgba(34,197,94,0.1)',
            borderRadius:6,
          }}>
            <div className="flex items-center gap-3">
              <div style={{width:34, height:34, background:'#22c55e', clipPath:'polygon(50% 0,100% 50%,50% 100%,0 50%)', filter:'drop-shadow(0 0 8px #22c55e)'}}/>
              <div>
                <div className="font-display text-xl" style={{color:'#22c55e', textShadow:'0 0 10px #22c55e', letterSpacing:'0.1em'}}>YOUR TEAM</div>
                <div className="font-hud text-[10px] text-white/85 tracking-[0.2em]">PULL TO THE LEFT</div>
                <div className="font-hud text-[10px] text-white/85 tracking-[0.2em]">WORK TOGETHER</div>
              </div>
            </div>
          </div>

          {/* RULES */}
          <div className="relative px-4 py-3" style={{
            border:'1.5px solid rgba(233,30,140,0.7)',
            background:'rgba(0,0,0,0.78)',
            boxShadow:'0 0 18px rgba(233,30,140,0.4), inset 0 0 12px rgba(233,30,140,0.08)',
            borderRadius:6,
          }}>
            <div className="text-center font-display text-pink text-lg" style={{letterSpacing:'0.15em', textShadow:'0 0 10px rgba(233,30,140,0.8)'}}>RULES</div>
            <ul className="font-hud text-[10px] text-white/85 mt-1 space-y-0.5 tracking-[0.05em]">
              <li>• PULL THE ROPE AS A TEAM.</li>
              <li>• IF THEY PULL YOU OFF, YOU LOSE.</li>
              <li>• BALANCE AND TIMING ARE KEY.</li>
            </ul>
            <div className="font-hud text-[10px] text-pink text-center mt-2 tracking-[0.2em]" style={{textShadow:'0 0 8px rgba(233,30,140,0.8)'}}>TEAMWORK MAKES YOU WIN.</div>
          </div>

          {/* OPPONENT */}
          <div className="relative px-4 py-3" style={{
            border:'1.5px solid rgba(229,57,53,0.7)',
            background:'rgba(0,0,0,0.75)',
            boxShadow:'0 0 18px rgba(229,57,53,0.4), inset 0 0 12px rgba(229,57,53,0.1)',
            borderRadius:6,
          }}>
            <div className="flex items-center gap-3">
              <div style={{width:34, height:34, background:'#e53935', clipPath:'polygon(50% 0,100% 50%,50% 100%,0 50%)', filter:'drop-shadow(0 0 8px #e53935)'}}/>
              <div>
                <div className="font-display text-xl text-red-danger" style={{textShadow:'0 0 10px #e53935', letterSpacing:'0.1em'}}>OPPONENT</div>
                <div className="font-hud text-[10px] text-white/85 tracking-[0.2em]">PULL TO THE RIGHT</div>
                <div className="font-hud text-[10px] text-white/85 tracking-[0.2em]">DON'T LET THEM WIN</div>
              </div>
            </div>
          </div>
        </div>

        {/* Prize tag */}
        <div className="text-center mt-4">
          <span className="font-mono-tech text-gold text-lg" style={{textShadow:'0 0 12px rgba(245,197,24,0.6)'}}>PRIZE: {fmt(4_000_000)}</span>
        </div>
      </div>
    </div>
  );
}

/* ============= SQUID FINALE ============= */
export function SquidFinale({ onDone }: { onDone: GameDone }) {
  const moves = ['ATTACK','DEFEND','RUSH'] as const;
  const [round, setRound] = useState(1);
  const [pWins, setPWins] = useState(0);
  const [oWins, setOWins] = useState(0);
  const [reveal, setReveal] = useState<{p:string,o:string,res:string}|null>(null);
  const [done, setDone] = useState(false);

  const play = (m: typeof moves[number]) => {
    if (done) return;
    const o = moves[Math.floor(Math.random()*3)];
    let res: string;
    if (m === o) res = 'TIE';
    else if ((m==='ATTACK'&&o==='RUSH')||(m==='DEFEND'&&o==='ATTACK')||(m==='RUSH'&&o==='DEFEND')) res = 'WIN';
    else res = 'LOSE';
    setReveal({p:m, o, res});
    setTimeout(() => {
      const np = pWins + (res==='WIN'?1:0);
      const no = oWins + (res==='LOSE'?1:0);
      setPWins(np); setOWins(no);
      if (np >= 2) { setDone(true); setTimeout(() => onDone(true, 45_600_000_000, 'YOU TOOK THE WHOLE PRIZE.'), 600); return; }
      if (no >= 2) { setDone(true); setTimeout(() => onDone(false, 0, 'THE FINAL GAME CLAIMS ANOTHER.'), 600); return; }
      setRound(r=>r+1);
      setReveal(null);
    }, 1400);
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] p-4 md:p-6 fade-up">
      <div className="text-center mb-3">
        <div className="font-display text-3xl md:text-5xl glow-white">SQUID GAME</div>
        <div className="font-hud text-pink text-xs mt-1">FINAL ROUND. WINNER TAKES ALL.</div>
      </div>

      <div className="flex justify-center my-8">
        {/* CSS squid diagram */}
        <div className="relative" style={{width:240, height:300}}>
          <div className="absolute" style={{top:0, left:60, width:120, height:120, borderRadius:'50%', border:'3px solid #E91E8C', boxShadow:'0 0 25px rgba(233,30,140,0.5)'}} />
          <div className="absolute" style={{top:130, left:60, width:0,height:0, borderLeft:'60px solid transparent', borderRight:'60px solid transparent', borderTop:'100px solid transparent', borderBottom: '0', filter:'drop-shadow(0 0 10px #E91E8C)'}}>
            <svg viewBox="0 0 120 100" style={{position:'absolute', top:-100, left:-60, width:120, height:100}}>
              <polygon points="60,5 115,95 5,95" fill="none" stroke="#E91E8C" strokeWidth="3" />
            </svg>
          </div>
          <div className="absolute" style={{bottom:0, left:50, width:140, height:80, border:'3px solid #E91E8C', boxShadow:'0 0 25px rgba(233,30,140,0.5)'}} />
        </div>
      </div>

      <div className="text-center mb-6">
        <div className="font-mono-tech text-2xl text-pink">ROUND {round} / 3</div>
        <div className="flex justify-center gap-8 mt-2 font-hud text-sm">
          <span className="text-teal">YOU: {pWins}</span>
          <span className="text-red-danger">FOE: {oWins}</span>
        </div>
      </div>

      {reveal ? (
        <div className="text-center fade-up">
          <div className="font-display text-3xl mb-2">YOU: <span className="text-teal">{reveal.p}</span></div>
          <div className="font-display text-3xl mb-4">FOE: <span className="text-red-danger">{reveal.o}</span></div>
          <div className={`font-display text-5xl ${reveal.res==='WIN'?'text-gold glow-gold':reveal.res==='LOSE'?'text-red-danger glow-red':'text-white/60'}`}>{reveal.res}</div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
          {moves.map(m => <button key={m} onClick={() => play(m)} className="btn-outline-pink py-6 text-lg">{m}</button>)}
        </div>
      )}
    </div>
  );
}
