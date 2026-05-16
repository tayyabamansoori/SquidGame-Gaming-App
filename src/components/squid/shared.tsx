import { useEffect, useRef, useState } from 'react';

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let rx = 0, ry = 0, tx = 0, ty = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = tx + 'px'; dotRef.current.style.top = ty + 'px'; }
    };
    const loop = () => {
      rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
      if (ringRef.current) { ringRef.current.style.left = rx + 'px'; ringRef.current.style.top = ry + 'px'; }
      requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', move);
    loop();
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (<>
    <div ref={ringRef} className="cursor-ring" />
    <div ref={dotRef} className="cursor-dot" />
  </>);
}

export function Navbar({ page, setPage, playerNum }: { page: string; setPage: (p: any) => void; playerNum: string }) {
  const links = [
    { id: 'home', label: 'HOME' },
    { id: 'lobby', label: 'LOBBY' },
    { id: 'scoreboard', label: 'SCORES' },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] h-14 flex items-center justify-between px-6"
      style={{ background: 'rgba(5,5,8,0.92)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(233,30,140,0.3)' }}>
      <div className="flex items-center gap-3">
        <span className="text-pink text-xl">◇</span>
        <span className="font-display text-lg flicker tracking-wider">SQUID GAME</span>
      </div>
      <div className="hidden md:flex items-center gap-0">
        {links.map((l, i) => (
          <div key={l.id} className="flex items-center">
            {i > 0 && <span className="mx-4 h-4 w-px bg-pink-faint" style={{ background: 'rgba(233,30,140,0.4)' }} />}
            <button onClick={() => setPage(l.id)} className={`font-hud text-xs px-3 py-1 transition-all ${page === l.id ? 'text-pink' : 'text-white/70 hover:text-white'}`}>
              {l.label}
              {page === l.id && <div className="h-px mt-1" style={{ background: '#E91E8C', boxShadow: '0 0 8px #E91E8C' }} />}
            </button>
          </div>
        ))}
      </div>
      <div className="relative font-mono-tech text-xs text-pink px-3 py-1.5 corner-brackets" style={{ border: '1px solid rgba(233,30,140,0.5)' }}>
        <span className="cb-tr" /><span className="cb-bl" />
        PLAYER: {playerNum}
      </div>
    </nav>
  );
}

export function ScanlinesAndCursor() {
  return (<>
    <div className="scanlines pointer-events-none fixed inset-0 z-[9999]" />
    <Cursor />
  </>);
}

export function GuardSilhouette({ side = 'left', className = '' }: { side?: 'left' | 'right'; className?: string }) {
  return (
    <div className={`absolute bottom-0 ${side}-0 pointer-events-none ${className}`} style={{ width: 120, height: 200, opacity: 0.18 }}>
      <div className="relative w-full h-full">
        {/* hood */}
        <div style={{ position: 'absolute', top: 20, left: '50%', transform: 'translateX(-50%)', width: 80, height: 100, background: '#7a0a0a', borderRadius: '50% 50% 0 0', boxShadow: '0 0 20px rgba(229,57,53,0.4)' }} />
        {/* body */}
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 100, height: 100, background: '#5a0808' }} />
        {/* triangle symbol */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderBottom: '24px solid #000' }} />
      </div>
    </div>
  );
}

export function useTicker(min: number, max: number, intervalMs = 3000) {
  // Start from a stable value so SSR HTML matches the first client render
  // (avoids React hydration mismatch). The real ticker kicks in after mount.
  const [v, setV] = useState(min);
  useEffect(() => {
    setV(Math.floor(min + Math.random() * (max - min)));
    const id = setInterval(() => setV(Math.floor(min + Math.random() * (max - min))), intervalMs);
    return () => clearInterval(id);
  }, [min, max, intervalMs]);
  return v;
}
