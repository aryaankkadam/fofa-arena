import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, ArrowUpRight, Radio, Calendar, Award, Users } from 'lucide-react';
import SportTabs from '../components/SportTabs';
import UpcomingFixtures from '../components/UpcomingFixtures';
import { fetchAllScores, getScoreSummary, getStatusLabel, SPORT_CATALOG } from '../data/liveSports';

function FolderTabSvg({ color, align = 'left' }) {
  // Curved manila folder tab contour SVG matching anishdesignn.com
  const d =
    align === 'left'
      ? 'M0,44 L0,44 L120,44 C150,44 162,4 196,4 L640,4 C674,4 686,44 716,44 L1280,44 L1280,46 L0,46 Z'
      : 'M0,44 L564,44 C594,44 606,4 640,4 L1084,4 C1118,4 1130,44 1160,44 L1280,44 L1280,46 L0,46 Z';

  return (
    <svg
      className="folder-tab-contour"
      viewBox="0 0 1280 46"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={d} fill={color} stroke="#000000" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <rect x="0" y="43" width="1280" height="4" fill={color} />
    </svg>
  );
}

export default function Dashboard({ activeSport, setActiveSport, setActiveMatch }) {
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadScores = useCallback((showSpinner = false) => {
    if (showSpinner) setLoading(true);
    fetchAllScores()
      .then((results) => {
        setGroups(results);
        setLastUpdated(new Date());
        const all = results.flatMap((g) => g.scores);
        const live = all.find((s) => s.statusState === 'in') || all[0];
        if (live && setActiveMatch) {
          setActiveMatch({
            title: `${live.home} vs ${live.away}`,
            status: live.statusState === 'in' ? 'LIVE' : 'UPCOMING',
            sport: live.sportId,
            venue: live.venue || live.competition,
          });
        }
      })
      .finally(() => setLoading(false));
  }, [setActiveMatch]);

  useEffect(() => {
    loadScores(true);
    const id = setInterval(() => loadScores(false), 30000);
    return () => clearInterval(id);
  }, [loadScores]);

  const allScores = useMemo(() => {
    const order = { in: 0, pre: 1, post: 2 };
    const filtered = activeSport === 'all'
      ? groups
      : groups.filter((g) => g.sport.id === activeSport);
    return filtered
      .flatMap((g) => g.scores)
      .sort((a, b) => (order[a.statusState] ?? 1) - (order[b.statusState] ?? 1));
  }, [groups, activeSport]);

  const liveScores = useMemo(() => allScores.filter((s) => s.statusState === 'in'), [allScores]);
  const upcomingCount = useMemo(() => allScores.filter((s) => s.statusState === 'pre').length, [allScores]);
  const finalCount = useMemo(() => allScores.filter((s) => s.statusState === 'post').length, [allScores]);

  const topLive = liveScores[0] || allScores[0];

  return (
    <div>
      {/* ── TACTILE STACKED MANILA FOLDER INDEX (anishdesignn.com) ── */}
      <section className="folder-stage" aria-label="Arena Sections">
        <div className="folder-stack">
          {/* 01 LIVE SCORES — CORAL ORANGE */}
          <div
            className="folder-band folder-band-coral"
            onClick={() => navigate('/live')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/live')}
          >
            <FolderTabSvg color="#ff7e4d" align="left" />
            <div className="folder-band-body">
              <div className="folder-band-inner">
                <div className="folder-title-wrap">
                  <span className="folder-title">01 LIVE SCORES</span>
                  <Radio size={22} />
                </div>
                <div className="folder-ephemera">
                  <span className="sticker-pill is-lavender">
                    {liveScores.length} LIVE NOW
                  </span>
                  {topLive && (
                    <span className="sticker-pill">
                      {topLive.home} {getScoreSummary(topLive)} {topLive.away}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 02 FIXTURES — BUTTER YELLOW */}
          <div
            className="folder-band folder-band-yellow folder-band-right"
            onClick={() => navigate('/football-calendar')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/football-calendar')}
          >
            <FolderTabSvg color="#fff5b5" align="right" />
            <div className="folder-band-body">
              <div className="folder-band-inner">
                <div className="folder-title-wrap">
                  <span className="folder-title">02 FIXTURES</span>
                  <Calendar size={22} />
                </div>
                <div className="folder-ephemera">
                  <span className="sticker-pill is-coral">ESPN-SYNC</span>
                  <span className="sticker-pill">{upcomingCount} UPCOMING • F1 / CRK / FTB</span>
                </div>
              </div>
            </div>
          </div>

          {/* 03 STATS & FANTASY — POWDER BLUE */}
          <div
            className="folder-band folder-band-blue"
            onClick={() => navigate('/stats')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/stats')}
          >
            <FolderTabSvg color="#cae5f0" align="left" />
            <div className="folder-band-body">
              <div className="folder-band-inner">
                <div className="folder-title-wrap">
                  <span className="folder-title">03 STATS &amp; ROSTERS</span>
                  <Award size={22} />
                </div>
                <div className="folder-ephemera">
                  <span className="sticker-pill is-lime">R0STERS 2026/27</span>
                  <span className="sticker-pill">PLAYER RATINGS &amp; LEADERBOARD</span>
                </div>
              </div>
            </div>
          </div>

          {/* 04 WATCH PARTY — PASTEL PINK */}
          <div
            className="folder-band folder-band-pink folder-band-right"
            onClick={() => navigate('/watch-party')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/watch-party')}
          >
            <FolderTabSvg color="#ffd6ec" align="right" />
            <div className="folder-band-body">
              <div className="folder-band-inner">
                <div className="folder-title-wrap">
                  <span className="folder-title">04 WATCH PARTY</span>
                  <Users size={22} />
                </div>
                <div className="folder-ephemera">
                  <span className="sticker-pill is-yellow">CO-WATCH ROOMS</span>
                  <span className="sticker-pill">LIVE STREAMS &amp; OBS</span>
                </div>
              </div>
              <div className="folder-footer-meta">
                <span>FOFA ARENA — LIVE TELEMETRY</span>
                <span>+ 2027 . VER . 02</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE SCOREBOARD & TELEMETRY FEED ── */}
      <main className="main-content">
        <div className="page-shell">
          <div className="section-head">
            <div>
              <div className="eyebrow">REAL-TIME MULTI-SPORT FEED</div>
              <h2 style={{ fontSize: '1.5rem' }}>ALL LIVE SCORES</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <span className="section-note">
                {lastUpdated ? `UPDATED ${lastUpdated.toLocaleTimeString()}` : 'SYNCING...'} • 30S AUTO-POLL
              </span>
              <button type="button" className="ghost-button" onClick={() => loadScores(true)}>
                <RefreshCw size={14} className={loading ? 'spinning' : ''} />
                REFRESH
              </button>
            </div>
          </div>

          <div className="stat-grid">
            <div className="stat-card" style={{ background: '#ff7e4d' }}>
              <div className="stat-label" style={{ color: '#000' }}>LIVE NOW</div>
              <div className="stat-value">{liveScores.length}</div>
            </div>
            <div className="stat-card" style={{ background: '#fff5b5' }}>
              <div className="stat-label" style={{ color: '#000' }}>UPCOMING</div>
              <div className="stat-value">{upcomingCount}</div>
            </div>
            <div className="stat-card" style={{ background: '#cae5f0' }}>
              <div className="stat-label" style={{ color: '#000' }}>FINAL RESULTS</div>
              <div className="stat-value">{finalCount}</div>
            </div>
            <div className="stat-card" style={{ background: '#ffd6ec' }}>
              <div className="stat-label" style={{ color: '#000' }}>SPORTS TRACKED</div>
              <div className="stat-value">{SPORT_CATALOG.length}</div>
            </div>
          </div>

          <SportTabs activeSport={activeSport} onSelect={setActiveSport} />

          {loading && !allScores.length ? (
            <div className="loading-state">
              <div className="loading-spinner" />
              <div>FETCHING LIVE SCOREBOARDS...</div>
            </div>
          ) : allScores.length ? (
            <div className="score-grid">
              {allScores.slice(0, 24).map((score) => {
                const isLive = score.statusState === 'in';
                return (
                  <button
                    key={score.id}
                    type="button"
                    className="score-card"
                    onClick={() => navigate(`/live/${score.sportId}`)}
                  >
                    <div className="score-topline">
                      <span className="sport-pill">{score.sportLabel}</span>
                      <span className={`status-pill ${isLive ? 'is-live' : ''}`}>
                        {isLive ? '● ' : ''}
                        {score.statusText || getStatusLabel(score.statusState)}
                      </span>
                    </div>

                    <div className="teams-row">
                      <div className="team-name">{score.home}</div>
                      <div className="score-number">{getScoreSummary(score)}</div>
                      <div className="team-name">{score.away}</div>
                    </div>

                    <div className="score-meta" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span>{score.competition}{score.venue ? ` • ${score.venue}` : ''}</span>
                      <ArrowUpRight size={14} />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">NO MATCHES FOUND FOR THIS FILTER.</div>
          )}

          <div style={{ marginTop: 12 }}>
            <UpcomingFixtures limit={8} />
          </div>
        </div>
      </main>
    </div>
  );
}
