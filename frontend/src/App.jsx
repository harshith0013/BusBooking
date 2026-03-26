import { useState } from 'react';
import BusList from './components/BusList';
import BookingForm from './components/BookingForm';
import AuthForm from './components/AuthForm';
import Home from './components/Home';
import { AuthProvider, useAuth } from './context/AuthContext';
import './App.css';

function AppContent() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [showAuth, setShowAuth] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();

  const handleBookingSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // 1. Logged In -> Dashboard
  if (isAuthenticated) {
    return (
      <div className="dashboard-container">
        <aside className="sidebar">
          <div className="logo">BusReserve</div>
          <div className="user-profile">
             <div className="avatar">{user?.username?.[0]?.toUpperCase()}</div>
             <p>Welcome, <strong>{user?.username}</strong></p>
          </div>
          <nav className="sidebar-nav">
            <a href="#" className="active">Dashboard</a>
            <a href="#">My Bookings</a>
            <a href="#">Profile</a>
            <a href="#" onClick={logout} className="logout-link">Logout</a>
          </nav>
        </aside>
        
        <main className="dashboard-main">
          <header className="dashboard-header">
            <h1>Reservation Dashboard</h1>
            <div className="stats-bar">
               <div className="stat"><span>System Status:</span> <span className="online">Online</span></div>
            </div>
          </header>
          
          <div className="dashboard-grid">
            <section className="dashboard-left">
              <BusList refreshTrigger={refreshTrigger} />
            </section>
            <section className="dashboard-right">
              <BookingForm onSuccess={handleBookingSuccess} />
            </section>
          </div>
        </main>
      </div>
    );
  }

  // 2. Not logged in, but clicked "Get Started" -> AuthForm
  if (showAuth) {
    return (
      <div className="auth-wrapper">
        <button className="back-btn" onClick={() => setShowAuth(false)}>&larr; Back to Home</button>
        <AuthForm />
      </div>
    );
  }

  // 3. Not logged in -> Home Page
  return <Home onGetStarted={() => setShowAuth(true)} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
