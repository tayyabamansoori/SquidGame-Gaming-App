import { useEffect, useState } from 'react';
import { Navbar, ScanlinesAndCursor } from './shared';
import { HomePage, LobbyPage, ResultsPage, ScoreboardPage, GAMES, type GameId } from './pages';
import { RedLightGreenLight, Dalgona, Marbles, GlassBridge, TugOfWar, SquidFinale } from './games';

type Page = 'home'|'lobby'|'game'|'results'|'scoreboard';

export default function SquidApp() {
  const [page, setPage] = useState<Page>('home');
  const [game, setGame] = useState<GameId|null>(null);
  const [player, setPlayer] = useState<any>({ name:'', number:'067', totalScore:0, gamesCompleted:[] as GameId[], eliminatedCount:0 });
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('squid_player');
      if (raw) setPlayer(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => { try { localStorage.setItem('squid_player', JSON.stringify(player)); } catch {} }, [player]);

  const setNav = (p: any) => { setPage(p); setGame(null); };

  const onPickGame = (g: GameId) => { setGame(g); setPage('game'); };

  const onGameDone = (won: boolean, prize: number, message: string) => {
    if (!game) return;
    const meta = GAMES.find(x => x.id === game)!;
    setResult({ won, prize, message, game: meta.name });
    if (won) {
      setPlayer((p:any) => ({
        ...p,
        totalScore: p.totalScore + prize,
        gamesCompleted: p.gamesCompleted.includes(game) ? p.gamesCompleted : [...p.gamesCompleted, game],
      }));
    } else {
      setPlayer((p:any) => ({ ...p, eliminatedCount: p.eliminatedCount + 1 }));
    }
    setPage('results');
  };

  return (
    <div className="min-h-screen scanlines" style={{background:'#050508', color:'#fff'}}>
      <ScanlinesAndCursor />
      <Navbar page={page === 'game' || page === 'results' ? 'lobby' : page} setPage={setNav} playerNum={player.number || '067'} />
      <div className="pt-14">
        {page === 'home' && <HomePage onEnter={() => setPage('lobby')} />}
        {page === 'lobby' && <LobbyPage player={player} setPlayer={setPlayer} onPick={onPickGame} />}
        {page === 'scoreboard' && <ScoreboardPage player={player} leaderboard={[]} />}
        {page === 'game' && game === 'rlgl' && <RedLightGreenLight onDone={onGameDone} />}
        {page === 'game' && game === 'honeycomb' && <Dalgona onDone={onGameDone} />}
        {page === 'game' && game === 'marbles' && <Marbles onDone={onGameDone} />}
        {page === 'game' && game === 'bridge' && <GlassBridge onDone={onGameDone} />}
        {page === 'game' && game === 'tug' && <TugOfWar onDone={onGameDone} />}
        {page === 'game' && game === 'squid' && <SquidFinale onDone={onGameDone} />}
        {page === 'results' && <ResultsPage result={result} onLobby={() => setNav('lobby')} onScores={() => setNav('scoreboard')} />}
      </div>
    </div>
  );
}
