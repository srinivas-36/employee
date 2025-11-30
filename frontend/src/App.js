import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import '@/App.css';
import AuthPage from './pages/AuthPage';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import MarkAttendance from './pages/MarkAttendance';
import MyAttendanceHistory from './pages/MyAttendanceHistory';
import AllEmployeesAttendance from './pages/AllEmployeesAttendance';
import TeamCalendar from './pages/TeamCalendar';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import { Toaster } from './components/ui/sonner';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="App">
      <BrowserRouter>
        {user && <Navbar user={user} onLogout={handleLogout} />}
        <Routes>
          <Route
            path="/"
            element={!user ? <AuthPage onLogin={handleLogin} /> : <Navigate to={user.role === 'employee' ? '/employee/dashboard' : '/manager/dashboard'} />}
          />
          <Route
            path="/employee/dashboard"
            element={user?.role === 'employee' ? <EmployeeDashboard user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/manager/dashboard"
            element={user?.role === 'manager' ? <ManagerDashboard user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/mark-attendance"
            element={user?.role === 'employee' ? <MarkAttendance user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/my-attendance"
            element={user?.role === 'employee' ? <MyAttendanceHistory user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/all-attendance"
            element={user?.role === 'manager' ? <AllEmployeesAttendance /> : <Navigate to="/" />}
          />
          <Route
            path="/team-calendar"
            element={user?.role === 'manager' ? <TeamCalendar /> : <Navigate to="/" />}
          />
          <Route
            path="/reports"
            element={user?.role === 'manager' ? <Reports /> : <Navigate to="/" />}
          />
          <Route
            path="/profile"
            element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/" />}
          />
        </Routes>
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </div>
  );
}

export default App;
