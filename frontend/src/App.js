import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Setup from './pages/Setup';
import Session from './pages/Session';
import Summary from './pages/Summary';
import Library from './pages/Library';
import History from './pages/History';

function Layout() {
  const location = useLocation();
  const isSession = location.pathname === '/session';

  return (
    <div className="min-h-screen bg-ink-950 text-ink-200">
      {!isSession && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/session" element={<Session />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/library" element={<Library />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
