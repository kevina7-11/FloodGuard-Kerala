import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import SOSPage from './pages/SOSPage';
import ReliefCampsPage from './pages/ReliefCampsPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-900 text-slate-200 flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/sos" element={<SOSPage />} />
            <Route path="/camps" element={<ReliefCampsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
