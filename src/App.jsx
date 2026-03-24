import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ToastContainer from './components/ToastContainer';
import Dashboard from './features/Dashboard';
import ActionConsole from './features/ActionConsole';
import Positions from './features/Positions';
import Activity from './features/Activity';
import Analytics from './features/Analytics';
import { useCCIP } from './hooks/useCCIP';

function AppLayout() {
  // Initialize CCIP logs + GSM on mount
  useCCIP();

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header />
        <main style={{ flex: 1, overflow: 'auto', backgroundColor: 'var(--color-bg)' }}>
          <Routes>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}

function DashboardPage() {
  return (
    <div>
      <Dashboard />
      <div style={{ padding: '0 24px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '16px' }}>
          <div />
          <ActionConsole />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
