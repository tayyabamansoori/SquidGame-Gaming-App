import { useEffect, useMemo, useState } from 'react';
import { GuardSilhouette, useTicker } from './shared';
import heroBg from '@/assets/squid-hero-bg.png';
import lobbyBg from '@/assets/squid-lobby-bg.jpg';
import g1 from '@/assets/sq-game1.png';
import g2 from '@/assets/sq-game2.jpg';
import g3 from '@/assets/sq-game3.jpg';
import g4 from '@/assets/sq-game4.jpg';
import g5 from '@/assets/sq-game5.jpg';
import g6 from '@/assets/sq-game6.jpg';

const GAME_THUMBS: Record<string, string> = {
  rlgl: g1, honeycomb: g2, marbles: g3, bridge: g4, tug: g5, squid: g6,
};

const fmt = (n: number) => '₩' + n.toLocaleString();

export type GameId = 'rlgl'|'honeycomb'|'marbles'|'bridge'|'tug'|'squid';

export const GAMES: { id: GameId; name: string; emoji: string; desc: string; prize: number; difficulty: string }[] = [
  { id:'rlgl', name:'RED LIGHT, GREEN LIGHT', emoji:'👁️', desc:'Move when she sleeps. Freeze when she sees.', prize:1_000_000, difficulty:'EASY' },
  { id:'honeycomb', name:'DALGONA HONEYCOMB', emoji:'🍯', desc:'A needle, a shape, and the patience of a saint.', prize:2_000_000, difficulty:'MEDIUM' },
  { id:'marbles', name:'MARBLE ODDS & EVENS', emoji:'🔮', desc:'Bet against the house. Lose all and perish.', prize:3_000_000, difficulty:'MEDIUM' },
  { id:'bridge', name:'GLASS BRIDGE', emoji:'🪟', desc:'Tempered or normal. Choose. Pray.', prize:5_000_000, difficulty:'HARD' },
  { id:'tug', name:'TUG OF WAR', emoji:'🪢', desc:'Pull harder than the void pulling you back.', prize:4_000_000, difficulty:'HARD' },
  { id:'squid', name:'SQUID GAME', emoji:'🦑', desc:'The final chalk lines. Winner takes all.', prize:45_600_000_000, difficulty:'DEADLY' },
];

export function HomePage({ onEnter }: { onEnter: () => void }) {
  const survivors = useTicker(100, 456);
  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] overflow-hidden flex items-center justify-center px-4 py-12 fade-up">
      {/* cinematic bg */}
      <img src={heroBg} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover" style={{objectPosition:'center'}} />
      {/* dark + pink vignette overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{background:'linear-gradient(180deg, rgba(5,5,8,0.55) 0%, rgba(5,5,8,0.35) 40%, rgba(5,5,8,0.85) 100%)'}} />
      <div className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse at 50% 35%, rgba(233,30,140,0.22), transparent 55%)'}} />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        <div className="font-mono-tech text-pink text-[11px]" style={{letterSpacing:'0.5em', opacity:0.85}}>SEASON 3 · SURVIVAL PROTOCOL 7734</div>

        <div className="mt-[58vh]" />

        <p className="font-body text-white/70 text-sm md:text-base max-w-md" style={{lineHeight:2}}>
          456 strangers entered.<br/>Only one walked out alive.<br/>Now it's your turn.
        </p>

        <div className="mt-8 px-8 py-4 corner-brackets relative bg-black/60" style={{border:'1px solid rgba(233,30,140,0.5)'}}>
          <span className="cb-tr"/><span className="cb-bl"/>
          <div className="font-hud text-[11px] text-muted">TOTAL PRIZE POOL</div>
          <div className="font-mono-tech text-3xl md:text-5xl text-gold glow-gold mt-1">{fmt(45_600_000_000)}</div>
        </div>

        <button onClick={onEnter} className="btn-pink corner-brackets relative mt-8 w-full max-w-md py-5" style={{fontSize:18}}>
          <span className="cb-tr"/><span className="cb-bl"/>
          ENTER THE FACILITY →
        </button>

        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            <svg key="c" width="32" height="32"><circle cx="16" cy="16" r="13" fill="none" stroke="#E91E8C" strokeWidth="2.5" style={{filter:'drop-shadow(0 0 6px #E91E8C)'}}/></svg>,
            <svg key="t" width="32" height="32"><polygon points="16,3 29,29 3,29" fill="none" stroke="#E91E8C" strokeWidth="2.5" style={{filter:'drop-shadow(0 0 6px #E91E8C)'}}/></svg>,
            <svg key="s" width="32" height="32"><rect x="3" y="3" width="26" height="26" fill="none" stroke="#E91E8C" strokeWidth="2.5" style={{filter:'drop-shadow(0 0 6px #E91E8C)'}}/></svg>
          ].map((el,i) => (
            <div key={i} className="flex items-center justify-center" style={{width:80,height:80, border:'1px solid rgba(233,30,140,0.5)'}}>{el}</div>
          ))}
        </div>

        <div className="mt-10 font-mono-tech text-[12px] text-muted" style={{letterSpacing:'0.3em'}}>
          <span className="text-pink">●</span> <span className="text-pink">{survivors}</span> PLAYERS CURRENTLY SURVIVING
        </div>
          <div className="text-pink">
 Developed by @Tayyaba-Rehan
  </div>
      </div>
    </div>
  );
}

function SquidLogo() {
  // Stylized "SQUID GAME" matching the reference: Q has pink circle, A is pink triangle, trailing pink dash
  const lineStyle: React.CSSProperties = {
    fontFamily: "'Black Han Sans', sans-serif",
    fontSize: 'clamp(64px, 14vw, 132px)',
    lineHeight: 0.92,
    letterSpacing: '0.08em',
    color: '#fff',
    textShadow: '0 0 30px rgba(255,255,255,0.25), 0 4px 0 rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.04em',
  };
  return (
    <div className="my-6 select-none" style={{filter:'drop-shadow(0 0 40px rgba(233,30,140,0.35))'}}>
      <div style={lineStyle}>
        <span>S</span>
        {/* Q as circle with pink dot */}
        <span style={{position:'relative', display:'inline-block', width:'0.95em', height:'0.95em'}}>
          <span style={{position:'absolute', inset:0, borderRadius:'50%', border:'0.09em solid #fff', boxSizing:'border-box'}} />
          <span style={{position:'absolute', left:'50%', top:'50%', width:'0.32em', height:'0.32em', borderRadius:'50%', background:'#E91E8C', transform:'translate(-50%,-50%)', boxShadow:'0 0 18px #E91E8C'}} />
          <span style={{position:'absolute', right:'-0.05em', bottom:'-0.05em', width:'0.22em', height:'0.09em', background:'#fff', transform:'rotate(40deg)', transformOrigin:'left center'}} />
        </span>
        <span>U</span><span>I</span><span>D</span>
      </div>
      <div style={{...lineStyle, marginTop:'0.05em'}}>
        <span>G</span>
        {/* A as pink triangle */}
        <span style={{display:'inline-block', width:'0.85em', height:'0.95em', position:'relative'}}>
          <svg viewBox="0 0 100 100" width="100%" height="100%" style={{filter:'drop-shadow(0 0 18px #E91E8C)'}}>
            <polygon points="50,8 95,92 5,92" fill="#E91E8C" />
          </svg>
        </span>
        <span>M</span>
        {/* E with elongated bottom bar in pink */}
        <span style={{position:'relative', display:'inline-block'}}>E</span>
        <span style={{display:'inline-block', width:'0.55em', height:'0.13em', background:'#E91E8C', boxShadow:'0 0 18px #E91E8C', marginLeft:'-0.05em', alignSelf:'flex-end', marginBottom:'0.18em'}} />
      </div>
    </div>
  );
}

export function LobbyPage({ player, setPlayer, onPick }: any) {
  const [name, setName] = useState(player.name || '');
  const [cycling, setCycling] = useState(player.number || '067');
  const [registered, setRegistered] = useState(!!player.name);

  useEffect(() => {
    if (registered) return;
    const id = setInterval(() => setCycling(String(Math.floor(Math.random()*999)).padStart(3,'0')), 60);
    return () => clearInterval(id);
  }, [registered]);

  const register = () => {
    if (!name.trim()) return;
    setRegistered(true);
    setPlayer({ ...player, name: name.trim(), number: cycling });
  };

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] fade-up overflow-hidden">
      {/* cinematic lobby background */}
      <img
        src={lobbyBg}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center top' }}
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(180deg, rgba(5,5,8,0.55) 0%, rgba(5,5,8,0.78) 60%, rgba(5,5,8,0.95) 100%)' }} />

      <div className="relative z-10 p-4 md:p-8 max-w-6xl mx-auto">
      {!registered && (
        <div className="max-w-xl mx-auto bg-card-dark border-pink p-6 corner-brackets relative"><span className="cb-tr"/><span className="cb-bl"/>
          <div className="font-hud text-pink text-sm mb-6">▸ IDENTITY REGISTRATION</div>
          <div className="space-y-5">
            <div>
              <label className="font-hud text-[10px] text-muted">CONTESTANT NAME</label>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="ENTER YOUR NAME"
                className="w-full mt-2 bg-black border border-pink-faint focus:border-pink px-4 py-3 font-mono-tech text-white"
                style={{borderColor:'rgba(233,30,140,0.4)'}} />
            </div>
            <div className="text-center py-4">
              <div className="font-hud text-[10px] text-muted">YOUR PLAYER NUMBER</div>
              <div className="font-mono-tech text-pink mt-2" style={{fontSize:56, textShadow:'0 0 25px #E91E8C'}}>{cycling}</div>
            </div>
            <button onClick={register} className="btn-outline-pink w-full py-3">CONFIRM REGISTRATION ▶</button>
          </div>
        </div>
      )}

      {registered && (<>
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { l:'ALIVE',       v:'312',                 abbr:'A', c:'text-pink' },
            { l:'ELIMINATED',  v:'144',                 abbr:'E', c:'text-pink' },
            { l:'YOUR SCORE',  v:fmt(player.totalScore),abbr:'S', c:'text-pink' },
            { l:'PRIZE SHARE', v:fmt(player.totalScore),abbr:'P', c:'text-pink' },
          ].map(s => (
            <div key={s.l} className="relative px-4 py-3 flex items-center gap-3"
              style={{ background:'rgba(10,10,14,0.85)', border:'1px solid rgba(233,30,140,0.45)' }}>
              <div className="w-9 h-9 flex items-center justify-center text-pink font-mono-tech text-xs"
                style={{ background:'rgba(233,30,140,0.12)', border:'1px solid rgba(233,30,140,0.5)' }}>
                {s.abbr}
              </div>
              <div className="leading-tight">
                <div className="font-hud text-[10px] text-white/70" style={{letterSpacing:'0.2em'}}>{s.l}</div>
                <div className={`font-mono-tech text-xl ${s.c}`} style={{textShadow:'0 0 12px rgba(233,30,140,0.5)'}}>{s.v}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Section header with underline */}
        <div className="mb-3">
          <div className="font-hud text-white text-xs mb-2" style={{letterSpacing:'0.3em'}}>AVAILABLE GAMES</div>
          <div className="h-px w-full" style={{ background:'linear-gradient(90deg, #E91E8C, rgba(233,30,140,0.1))', boxShadow:'0 0 8px #E91E8C' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAMES.map((g,i) => {
            const locked = g.id === 'squid' && player.gamesCompleted.length < 5;
            const completed = player.gamesCompleted.includes(g.id);
            const diffColor =
              g.difficulty === 'EASY'   ? 'rgba(0,180,216,0.9)' :
              g.difficulty === 'MEDIUM' ? 'rgba(245,197,24,0.9)' :
              g.difficulty === 'HARD'   ? 'rgba(233,30,140,0.9)' :
                                          'rgba(229,57,53,0.95)';
            return (
              <div key={g.id}
                className="relative transition-all hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(233,30,140,0.45)]"
                style={{ background:'rgba(10,10,14,0.92)', border:'1px solid rgba(233,30,140,0.5)' }}>
                {/* Difficulty pill */}
                <div className="absolute top-3 right-3 z-10 font-hud text-[10px] px-2 py-1"
                  style={{ background:'rgba(0,0,0,0.7)', color:diffColor, border:`1px solid ${diffColor}`, letterSpacing:'0.2em' }}>
                  {g.difficulty}
                </div>

                {/* Top split: icon tile + thumbnail */}
                <div className="flex h-32">
                  <div className="w-32 shrink-0 flex items-center justify-center"
                    style={{ background:'#000', borderRight:'1px solid rgba(233,30,140,0.35)' }}>
                    <span className="font-mono-tech text-pink" style={{ fontSize:28, textShadow:'0 0 10px rgba(233,30,140,0.6)' }}>G{i+1}</span>
                  </div>
                  <div className="flex-1 relative overflow-hidden">
                    <img src={GAME_THUMBS[g.id]} alt={g.name} loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background:'linear-gradient(180deg, rgba(5,5,8,0.1), rgba(5,5,8,0.6))' }} />
                  </div>
                </div>

                {/* Body */}
                <div className="p-4">
                  <div className="font-display text-xl text-white tracking-wider">GAME {i+1}</div>
                  <div className="font-hud text-pink text-xs mt-1 mb-2" style={{letterSpacing:'0.18em'}}>
                    {locked ? 'COMPLETE ALL 5 GAMES TO UNLOCK' : g.name}
                  </div>
                  <div className="text-[12px] text-white/60 mb-4 min-h-[36px] leading-snug">
                    {locked ? 'The final challenge. Winner takes all.' : g.desc}
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <div className="font-hud text-[10px] text-white/60" style={{letterSpacing:'0.2em'}}>PRIZE</div>
                      <div className="font-mono-tech text-pink text-sm" style={{textShadow:'0 0 10px rgba(233,30,140,0.5)'}}>{fmt(g.prize)}</div>
                    </div>
                    {locked
                      ? <button disabled className="font-hud text-xs px-4 py-2 flex items-center gap-2"
                          style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.2)', color:'rgba(255,255,255,0.5)', letterSpacing:'0.2em' }}>
                          LOCKED
                        </button>
                      : <button onClick={()=>onPick(g.id)} className="btn-pink font-hud text-xs px-5 py-2" style={{letterSpacing:'0.2em'}}>
                          {completed ? 'REPLAY ▶' : 'PLAY ▶'}
                        </button>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom symbols footer */}
        <div className="flex items-center justify-center gap-6 mt-10 pb-4 text-pink/80" style={{filter:'drop-shadow(0 0 8px rgba(233,30,140,0.5))'}}>
          <svg width="22" height="22"><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
          <svg width="22" height="22"><polygon points="11,2 20,20 2,20" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
          <svg width="22" height="22"><rect x="2" y="2" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6"/></svg>
        </div>
      </>)}
      </div>
    </div>
  );
}

export function ResultsPage({ result, onLobby, onScores }: any) {
  const won = result?.won;
  const confetti = useMemo(() => won ? Array.from({length:60}).map((_,i) => ({
    left: Math.random()*100, delay: Math.random()*1.5, dur: 2.5+Math.random()*2,
    color: ['#E91E8C','#f5c518','#00b4d8','#ffffff'][i%4], size: 6+Math.random()*8, rot: Math.random()*360,
  })) : [], [won]);

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4 fade-up overflow-hidden">
      {confetti.map((c,i) => (
        <div key={i} className="absolute" style={{
          left: c.left+'%', top:0, width:c.size, height:c.size, background:c.color,
          animation:`confetti-fall ${c.dur}s linear ${c.delay}s forwards`, transform:`rotate(${c.rot}deg)`
        }} />
      ))}
      <div className="text-center max-w-md">
        <div className={`text-7xl mb-4 ${won?'bounce-icon':'pulse-pink'}`}>{won?'🏆':'💀'}</div>
        <div className={`font-display ${won?'text-gold glow-gold':'text-red-danger glow-red'}`} style={{fontSize:72, lineHeight:1}}>
          {won?'SURVIVED':'ELIMINATED'}
        </div>
        <div className="text-white/60 mt-4 font-body">{result?.message}</div>
        {won && (
          <div className="mt-6 px-6 py-4 bg-card-dark border-gold inline-block">
            <div className="font-hud text-[10px] text-gold">PRIZE EARNED</div>
            <div className="font-mono-tech text-4xl text-gold glow-gold">{fmt(result.prize)}</div>
          </div>
        )}
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button onClick={onLobby} className="btn-outline-pink py-3">BACK TO LOBBY</button>
          <button onClick={onScores} className="btn-pink py-3">VIEW RANKINGS</button>
        </div>
      </div>
    </div>
  );
}

export function ScoreboardPage({ player, leaderboard }: any) {
  const symbols = ['○','△','□','○','△'];
  const allRows = [
    { rank:1, num:'001', name:'HWANG JUN-HO', games:5, prize:45_600_000_000 },
    { rank:2, num:'199', name:'KANG SAE-BYEOK', games:5, prize:38_750_000_000 },
    { rank:3, num:'218', name:'CHO SANG-WOO', games:4, prize:27_300_000_000 },
    { rank:4, num: player.number||'067', name:`${(player.name||'PLAYER').toUpperCase()} (YOU)`, games:player.gamesCompleted.length, prize:player.totalScore, you:true },
    { rank:5, num:'456', name:'SEONG GI-HUN', games:3, prize:8_200_000_000 },
    { rank:6, num:'101', name:'JANG DEOK-SU', games:3, prize:6_750_000_000 },
    { rank:7, num:'240', name:'HAN MI-NYEO', games:2, prize:4_100_000_000 },
    { rank:8, num:'278', name:'CHO HYUN-JU', games:2, prize:2_900_000_000 },
  ];

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] p-4 md:p-8 fade-up overflow-hidden">
      <div className="text-center mb-2">
        <div className="font-display text-4xl md:text-6xl text-white glow-white">SURVIVOR RANKINGS</div>
      </div>
      <div className="flex items-center justify-center gap-3 mb-2">
        <div className="h-px w-32 bg-pink" style={{boxShadow:'0 0 8px #E91E8C'}} />
        <span className="text-pink">○ △ □</span>
        <div className="h-px w-32 bg-pink" style={{boxShadow:'0 0 8px #E91E8C'}} />
      </div>
      <div className="text-center font-hud text-xs text-muted mb-8">ONLY THE STRONGEST WALK AWAY WITH EVERYTHING.</div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        <div className="bg-card-dark border-pink corner-brackets relative overflow-x-auto"><span className="cb-tr"/><span className="cb-bl"/>
          <table className="w-full">
            <thead>
              <tr className="border-b border-pink-faint">
                {['RANK','PLAYER','NAME','GAMES COMPLETED','TOTAL PRIZE'].map(h => <th key={h} className="font-hud text-[11px] text-pink text-left p-3" style={{letterSpacing:'0.25em'}}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {allRows.map(r => (
                <tr key={r.rank} className="border-b border-pink-faint/40 hover:bg-pink/5 transition-colors" style={r.you?{borderLeft:'4px solid #E91E8C'}:{}}>
                  <td className="p-3 text-2xl">{r.rank===1?'🥇':r.rank===2?'🥈':r.rank===3?'🥉':<span className="text-muted font-mono-tech text-base">{r.rank}</span>}</td>
                  <td className="p-3"><span className="font-mono-tech text-pink px-2 py-1" style={{border:'1px solid rgba(233,30,140,0.5)'}}>{r.num}</span></td>
                  <td className="p-3">
                    <div className={`font-body text-sm ${r.you?'text-pink':'text-white'}`}>{r.name}</div>
                    <div className="text-gold text-xs mt-1">{'★'.repeat(r.games)}{'☆'.repeat(5-r.games)}</div>
                  </td>
                  <td className="p-3 font-mono-tech text-sm text-gold/80">
                    {symbols.map((s,i) => <span key={i} className="mr-1">{i<r.games?s:'-'}</span>)}
                  </td>
                  <td className="p-3 font-mono-tech text-gold">{fmt(r.prize)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <div className="bg-card-dark border-pink p-4 corner-brackets relative"><span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-pink text-sm mb-4">YOUR STATS</div>
            <div className="space-y-3 text-sm">
              <div><div className="font-hud text-[10px] text-muted">PLAYER NUMBER</div><div className="font-mono-tech text-xl">{player.number||'067'}</div></div>
              <div><div className="font-hud text-[10px] text-muted">TOTAL PRIZE</div><div className="font-mono-tech text-xl text-gold">{fmt(player.totalScore)}</div></div>
              <div><div className="font-hud text-[10px] text-muted">GAMES COMPLETED</div><div className="font-mono-tech text-xl">{player.gamesCompleted.length} / 5</div></div>
              <div><div className="font-hud text-[10px] text-muted">SURVIVAL RATE</div><div className="font-mono-tech text-xl text-teal">{Math.round((player.gamesCompleted.length / Math.max(1, player.gamesCompleted.length + player.eliminatedCount)) * 100)}%</div></div>
            </div>
          </div>
          <div className="bg-card-dark border-pink p-4 corner-brackets relative"><span className="cb-tr"/><span className="cb-bl"/>
            <div className="font-hud text-pink text-sm mb-3">ABOUT THE RANKINGS</div>
            <ul className="text-xs text-white/60 space-y-2 list-disc pl-4">
              <li>Rankings update after each game.</li>
              <li>Prizes are added to the total pool.</li>
              <li>Only survivors are ranked.</li>
            </ul>
            <div className="text-center mt-4 font-hud text-pink text-sm">TRUST NO ONE.<br/>SURVIVE ALWAYS.</div>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 font-mono-tech text-xs text-muted">
        <span className="text-pink">●</span> 456 PLAYERS. 1 WINNER.
      </div>

      <GuardSilhouette side="left" />
      <GuardSilhouette side="right" />
    </div>
  );
}
