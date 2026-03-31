import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from '../pages/Dashboard';
import History from '../pages/History';
import Chat from '../pages/Chat';
import AnalyticsDetail from '../pages/AnalyticsDetail';
import Rewards from '../pages/Rewards';
import Settings from '../pages/Settings';
import Scan from '../pages/Scan';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/analytics" element={<AnalyticsDetail />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/scan" element={<Scan />} />
      </Route>
    </Routes>
  );
}
