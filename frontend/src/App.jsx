import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ValidatePage from './pages/ValidatePage';

function App() {
  const token = localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={token ? <Navigate to="/" /> : <AuthPage />} />
        <Route path="/" element={token ? <DashboardPage /> : <Navigate to="/auth" />} />
        <Route path="/referrals/validate" element={<ValidatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
