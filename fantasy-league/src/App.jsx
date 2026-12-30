import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  Home,
  Calendar,
  Radio,
  Award,
  Users,
  Tv,
  Settings,
  Play,
  Volume2,
  VolumeX,
  Clapperboard,
  MonitorPlay,
  LogOut
} from 'lucide-react';
import Chatbot from './components/Chatbot';
import BrandLogo from './components/BrandLogo';

const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Leaderboard = React.lazy(() => import('./pages/Leaderboard'));
const AdminPanel = React.lazy(() => import('./pages/AdminPanel'));
const LiveTracking = React.lazy(() => import('./pages/LiveTracking'));
const LiveScorePage = React.lazy(() => import('./pages/LiveScorePage'));
const MatchDetail = React.lazy(() => import('./pages/MatchDetail'));
const WatchParty = React.lazy(() => import('./pages/WatchParty'));
const Auth = React.lazy(() => import('./pages/Auth'));
const Presentation = React.lazy(() => import('./pages/Presentation'));
const FootballLive = React.lazy(() => import('./pages/FootballLive'));
const F1Calendar = React.lazy(() => import('./pages/F1Calendar'));
const CricketCalendar = React.lazy(() => import('./pages/CricketCalendar'));
const FootballCalendar = React.lazy(() => import('./pages/FootballCalendar'));
const WatchLive = React.lazy(() => import('./pages/WatchLive'));
const Movies = React.lazy(() => import('./pages/Movies'));
const SportsurgeLive = React.lazy(() => import('./pages/SportsurgeLive'));
const PlayerStats = React.lazy(() => import('./pages/PlayerStats'));

function PageLoader() {
  return (
    <div className="loading-state">
      <div>
        <div className="loading-spinner" />
        <div>LOADING TELEMETRY SHEET...</div>
      </div>
    </div>
  );
}

function ProtectedRoute({ children, token }) {
  if (!token) return <Navigate to="/auth" replace />;
  return children;
}

function isActivePath(locationPath, itemPath) {
  if (itemPath === '/') return locationPath === '/';
  return locationPath === itemPath || locationPath.startsWith(`${itemPath}/`);
}

function Masthead({ soundEnabled, setSoundEnabled, token, setToken, liveCount }) {
  const location = useLocation();
  const [peeled, setPeeled] = useState(false);

  const navItems = [
    { path: '/', label: '00 INDEX' },
    { path: '/live', label: '01 LIVE SCORES', live: true },
    { path: '/football-calendar', label: '02 FIXTURES' },
    { path: '/f1-calendar', label: 'F1 GRID' },
    { path: '/cricket-calendar', label: 'CRICKET' },
    { path: '/stats', label: '03 STATS' },
    { path: '/leaderboard', label: 'RANKINGS' },
    { path: '/watch-party', label: '04 WATCH PARTY' },
    { path: '/live-streams', label: 'STREAMS', live: true },
    { path: '/admin', label: 'ADMIN' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('fantasy_token');
    localStorage.removeItem('fantasy_user');
    setToken(null);
  };

  return (
    <>
      <header className="masthead">
        <div className="masthead-inner">
          <div className="masthead-brand">
            <Link to="/" className="masthead-wordmark">
              <BrandLogo size={26} />
              <span>F0FA ARENA</span>
            </Link>
            <div className="masthead-descriptor">
              <div>LIVE TELEMETRY / FANTASY</div>
              <div>WATCH PARTY / ALL SPORTS</div>
            </div>
          </div>

          <div className="masthead-actions">
            <button
              type="button"
              className="scalloped-badge"
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Mute live ticker alerts' : 'Enable live ticker alerts'}
              onClick={() => setSoundEnabled((prev) => !prev)}
            >
              <svg className="seal-bg" viewBox="0 0 40 40" aria-hidden="true">
                <path
                  d="M20 1 L23.5 4.2 L28 2.6 L29.8 7.1 L34.5 7.4 L34.3 12.2 L38.5 14.3 L36.4 18.7 L39.2 22.4 L35.6 25.6 L36.5 30.3 L31.8 31.6 L30.8 36.3 L26 35.6 L23.3 39.5 L19.1 37 L15 39.5 L12.3 35.6 L7.5 36.3 L6.5 31.6 L1.8 30.3 L2.7 25.6 L-0.9 22.4 L1.9 18.7 L-0.2 14.3 L4 12.2 L3.8 7.4 L8.5 7.1 L10.3 2.6 L14.8 4.2 Z"
                  fill="#afaeff"
                  stroke="#000000"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="seal-icon">
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </span>
            </button>

            <div
              className="index-sticker-wrap"
              onClick={() => setPeeled((p) => !p)}
              title="Click to peel sticker"
            >
              {!peeled ? (
                <div className="index-sticker">
                  <span className="peel-tag">PEEL</span>
                  <div>ARENA INDEX</div>
                  <div>2027 . VER . 02</div>
                </div>
              ) : (
                <div className="index-sticker-underlay">
                  <div>ESPN + JOLPICA SYNC</div>
                  <div>{liveCount} LIVE FEEDS • 30S POLL</div>
                </div>
              )}
            </div>

            {token && (
              <button
                type="button"
                className="ghost-button"
                style={{ padding: '7px 10px' }}
                onClick={handleLogout}
                title="Sign out"
              >
                <LogOut size={14} />
              </button>
            )}
          </div>
        </div>
      </header>

      <nav className="editorial-subnav" aria-label="Primary navigation">
        <div className="editorial-subnav-inner">
          <div className="editorial-nav-links">
            {navItems.map((item) => {
              const active = isActivePath(location.pathname, item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`editorial-nav-link ${active ? 'is-active' : ''}`}
                >
                  <span>{item.label}</span>
                  {item.live && <span className="live-dot" />}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

function FloatingNav() {
  const location = useLocation();
  const links = [
    { path: '/', label: 'Index', icon: Home },
    { path: '/live', label: 'Live', icon: Radio },
    { path: '/football-calendar', label: 'Fixtures', icon: Calendar },
    { path: '/stats', label: 'Stats', icon: Award },
    { path: '/watch-party', label: 'Party', icon: Users },
    { path: '/live-streams', label: 'Streams', icon: MonitorPlay },
  ];

  return (
    <nav className="bottom-nav" aria-label="Quick navigation">
      {links.map((link) => {
        const IconComponent = link.icon;
        const active = isActivePath(location.pathname, link.path);
        return (
          <Link
            key={link.path}
            to={link.path}
            className={active ? 'is-active' : ''}
          >
            <IconComponent size={18} />
            <span>{link.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function AppRoutes({ activeSport, setActiveSport, token, setActiveMatch }) {
  return (
    <Routes>
      <Route path="/" element={<Dashboard activeSport={activeSport} setActiveSport={setActiveSport} setActiveMatch={setActiveMatch} />} />
      <Route path="/f1-calendar" element={<F1Calendar />} />
      <Route path="/cricket-calendar" element={<CricketCalendar />} />
      <Route path="/football-calendar" element={<FootballCalendar />} />
      <Route path="/football" element={<FootballLive />} />
      <Route path="/live/football" element={<FootballLive />} />
      <Route path="/match/:id" element={<MatchDetail setActiveMatch={setActiveMatch} />} />
      <Route path="/live" element={<LiveTracking activeSport={activeSport} setActiveSport={setActiveSport} setActiveMatch={setActiveMatch} />} />
      <Route path="/live/:sport" element={<LiveScorePage />} />
      <Route path="/watch-party" element={<WatchParty activeSport={activeSport} setActiveSport={setActiveSport} />} />
      <Route path="/watch-live" element={<WatchLive />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/live-streams" element={<SportsurgeLive />} />
      <Route path="/sportsurge" element={<Navigate to="/live-streams" replace />} />
      <Route path="/stats" element={<PlayerStats />} />
      <Route path="/leaderboard" element={<Leaderboard activeSport={activeSport} setActiveSport={setActiveSport} />} />
      <Route path="/create-team" element={<Navigate to="/stats" replace />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute token={token}>
            <AdminPanel activeSport={activeSport} setActiveSport={setActiveSport} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default function App() {
  const [activeSport, setActiveSport] = useState('all');
  const [token, setToken] = useState(localStorage.getItem('fantasy_token'));
  const [, setActiveMatch] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [liveCount] = useState(8);

  useEffect(() => {
    const handleStorage = () => setToken(localStorage.getItem('fantasy_token'));
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const basename = import.meta.env.BASE_URL.startsWith('/')
    ? import.meta.env.BASE_URL.replace(/\/$/, '')
    : undefined;

  return (
    <Router basename={basename}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/auth" element={<Auth setToken={setToken} />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route
            path="/*"
            element={
              <div className="editorial-shell">
                <Masthead
                  soundEnabled={soundEnabled}
                  setSoundEnabled={setSoundEnabled}
                  token={token}
                  setToken={setToken}
                  liveCount={liveCount}
                />
                <AppRoutes
                  activeSport={activeSport}
                  setActiveSport={setActiveSport}
                  token={token}
                  setActiveMatch={setActiveMatch}
                />
                <Link to="/live" className="edge-ribbon" aria-label="Live Scoreboard">
                  <span className="edge-ribbon-mark">W.</span>
                  <span className="edge-ribbon-label">LIVE SCORES</span>
                </Link>
                <FloatingNav />
                <Chatbot />
              </div>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}
