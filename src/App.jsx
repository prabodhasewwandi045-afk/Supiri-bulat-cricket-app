import React, { useEffect, useState } from 'react';
import './style.css';

const API = 'https://supiri-bulat-api.prabodhasewwandi045.workers.dev';

export default function App() {
  const [tab, setTab] = useState('live');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [updated, setUpdated] = useState('');

  async function load() {
    try {
      setError('');
      const r = await fetch(`${API}/api/matches?type=${tab}`);
      if (!r.ok) throw new Error('API error');
      const d = await r.json();
      setMatches(Array.isArray(d.matches) ? d.matches : []);
      setUpdated(new Date().toLocaleTimeString());
    } catch {
      setError('API connection failed. Check internet.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setLoading(true);
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [tab]);

  return (
    <div className="app">
      <header>
        <div className="logo">🏏 SUPIRI <span>BULAT</span></div>
        <small>CRICKET LIVE SCORE</small>
      </header>

      <nav>
        {['live', 'upcoming', 'results'].map(t =>
          <button key={t} className={tab === t ? 'active' : ''}
            onClick={() => { setSelected(null); setTab(t); }}>
            {t.toUpperCase()}
          </button>
        )}
      </nav>

      <main>
        {selected ? (
          <section className="detail">
            <button className="back" onClick={() => setSelected(null)}>← Back</button>
            <h2>{selected.team1} vs {selected.team2}</h2>
            <p className="type">{selected.match_type}</p>
            <div className="score">
              <h3>{selected.team1}</h3>
              <strong>{selected.score1 || '-'}</strong>
              <p>Overs: {selected.overs || '-'}</p>
              <hr />
              <h3>{selected.team2}</h3>
              <strong>{selected.score2 || '-'}</strong>
            </div>
            <p>Status: {selected.status || '-'}</p>
            <p>Venue: {selected.venue || '-'}</p>
            <p>{selected.result || ''}</p>
          </section>
        ) : (
          <>
            <div className="heading">
              <h2>{tab === 'live' ? 'LIVE MATCHES' : tab === 'upcoming' ? 'UPCOMING MATCHES' : 'MATCH RESULTS'}</h2>
              <button onClick={load}>↻ Refresh</button>
            </div>

            {loading && <p className="message">Loading matches...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && !error && matches.length === 0 &&
              <div className="empty">
                <div>🏏</div>
                <h3>No matches found</h3>
                <p>Matches will appear here when added to the API.</p>
              </div>
            }

            {matches.map((m, i) =>
              <article className="match" key={m.id || i}
                onClick={() => setSelected(m)}>
                <div className="matchtop">
                  <span>{m.match_type || 'CRICKET'}</span>
                  <b className={tab === 'live' ? 'live' : 'status'}>
                    {m.status || tab.toUpperCase()}
                  </b>
                </div>
                <div className="team">
                  <b>{m.team1}</b><strong>{m.score1 || '-'}</strong>
                </div>
                <div className="team">
                  <b>{m.team2}</b><strong>{m.score2 || '-'}</strong>
                </div>
                <div className="bottom">
                  <span>Overs: {m.overs || '-'}</span>
                  <span>{m.venue || ''}</span>
                </div>
                {m.result && <p>{m.result}</p>}
                <small>Tap for match details →</small>
              </article>
            )}
          </>
        )}
      </main>

      <footer>
        <div>🏠<small>Home</small></div>
        <div>🏏<small>Matches</small></div>
        <div>📊<small>Scores</small></div>
        <div>👤<small>Profile</small></div>
      </footer>
      <div className="updated">SUPIRI BULAT • Refresh: 15 sec • {updated}</div>
    </div>
  );
}
