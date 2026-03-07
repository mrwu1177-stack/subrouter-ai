import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Channels from './pages/Channels';
import Tokens from './pages/Tokens';
import Users from './pages/Users';
import TopUp from './pages/TopUp';
import Settings from './pages/Settings';
import Providers from './pages/Providers';
import ApiDocs from './pages/ApiDocs';
import SupplierRegister from './pages/SupplierRegister';
import SupplierDashboard from './pages/SupplierDashboard';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected route component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/docs" element={<ApiDocs />} />
      <Route path="/supplier/register" element={<SupplierRegister />} />
      
      {/* Protected user routes */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      
      {/* Protected admin routes */}
      <Route path="/admin" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Dashboard />} />
        <Route path="channels" element={<Channels />} />
        <Route path="providers" element={<Providers />} />
        <Route path="tokens" element={<Tokens />} />
        <Route path="users" element={<Users />} />
        <Route path="topup" element={<TopUp />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      
      {/* Supplier routes */}
      <Route path="/supplier/dashboard" element={
        <ProtectedRoute>
          <SupplierDashboard />
        </ProtectedRoute>
      } />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
