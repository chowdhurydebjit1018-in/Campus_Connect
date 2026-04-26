import { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AnalyzerPage from './pages/AnalyzerPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import { DataProvider } from './context/DataContext';
import { User } from './types';
import { currentUser, adminUser } from './data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => 'ambassador' | 'admin' | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => null,
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

function ProtectedLayout() {
  const { user, logout } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="flex min-h-screen">
      <Sidebar userName={user.name} userRole={user.role} points={user.points} onLogout={logout} />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

function AdminRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return <AdminDashboard />;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): 'ambassador' | 'admin' | null => {
    if (email === 'alex@campusconnect.ai' && password === 'password123') {
      setUser(currentUser);
      return 'ambassador';
    }
    if (email === 'admin@campusconnect.ai' && password === 'password123') {
      setUser(adminUser);
      return 'admin';
    }
    return null;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <BrowserRouter>
        <DataProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/login"
              element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace /> : <LoginPage onLogin={login} />}
            />
            <Route element={<ProtectedLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/analyzer" element={<AnalyzerPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/admin" element={<AdminRoute />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DataProvider>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
