import './App.css';
import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

// Page Imports
import HomePage from './pages/HomePage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import CreateListingPage from './pages/CreateListingPage';

// Component Imports
import ProtectedRoute from './components/ProtectedRoute';

// Simple component for a "Logout" button
const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token'); // Clear the token
    alert('Logged out successfully.');
    navigate('/'); // Go to home page
    window.location.reload(); // Force a refresh to update nav
  };

  return <button onClick={handleLogout}>Logout</button>;
};

function App() {
  const token = localStorage.getItem('token'); // Check if user is logged in

  return (
    <div>
      {/* Updated Navigation */}
      <nav style={{ padding: '10px', background: '#f0f0f0' }}>
        <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
        
        {/* Show "Post Ad" only if logged in */}
        {token && (
          <Link to="/post-ad" style={{ marginRight: '10px' }}>Post Ad</Link>
        )}

        {/* Show Login/Signup OR Logout */}
        {!token ? (
          <>
            <Link to="/signup" style={{ marginRight: '10px' }}>Sign Up</Link>
            <Link to="/login" style={{ marginRight: '10px' }}>Login</Link>
          </>
        ) : (
          <LogoutButton />
        )}
      </nav>

      <hr />

      {/* Page Content */}
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          {/* This is the protected route! */}
          <Route 
            path="/post-ad" 
            element={
              <ProtectedRoute>
                <CreateListingPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;