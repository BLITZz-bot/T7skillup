/**
 * Main App Component
 * 
 * Sets up routing for the entire application.
 * Handles role-based navigation (student vs admin).
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Auth Components
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';

// Student Components
import StudentDashboard from './components/student/StudentDashboard';
import Results from './components/student/Results';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';

// Common Components
import ProtectedRoute from './components/common/ProtectedRoute';
import Landing from './components/common/Landing';
<<<<<<< HEAD
import ChatbotWidget from './components/Chatbot/ChatbotWidget';
=======
>>>>>>> 446a50e681f12075205acc8f4e79b703506afbe9

/**
 * Dashboard Router Component
 * 
 * Automatically redirects users to the appropriate dashboard based on their role.
 */
const DashboardRouter = () => {
  const { userProfile } = useAuth();
<<<<<<< HEAD

  if (userProfile?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

=======
  
  if (userProfile?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }
  
>>>>>>> 446a50e681f12075205acc8f4e79b703506afbe9
  return <StudentDashboard />;
};

const App = () => {
<<<<<<< HEAD
  const { currentUser, userProfile } = useAuth();

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes - Auto-routes to correct dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardRouter />
            </ProtectedRoute>
          }
        />

        {/* Student Routes */}
        <Route
          path="/results"
          element={
            <ProtectedRoute>
              <Results />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global AI Chatbot - Visible only after login */}
      {currentUser && (
        <ChatbotWidget 
          geminiApiKey={import.meta.env.VITE_GEMINI_API_KEY} 
          userProfile={userProfile}
        />
      )}
    </>
=======
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes - Auto-routes to correct dashboard */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardRouter />
          </ProtectedRoute>
        } 
      />

      {/* Student Routes */}
      <Route 
        path="/results" 
        element={
          <ProtectedRoute>
            <Results />
          </ProtectedRoute>
        } 
      />

      {/* Admin Routes */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
>>>>>>> 446a50e681f12075205acc8f4e79b703506afbe9
  );
};

export default App;
