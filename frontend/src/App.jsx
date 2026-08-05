import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import CruiseDetail from './pages/CruiseDetail';
import BundleBuilder from './pages/BundleBuilder';
import MyBookings from './pages/MyBookings';
import BookingDetail from './pages/BookingDetail';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={
        <PrivateRoute>
          <Home />
        </PrivateRoute>
      } />
      <Route path="/cruise/:id" element={
        <PrivateRoute>
          <CruiseDetail />
        </PrivateRoute>
      } />
      <Route path="/bundle" element={
        <PrivateRoute>
          <BundleBuilder />
        </PrivateRoute>
      } />
      <Route path="/bookings" element={
        <PrivateRoute>
          <MyBookings />
        </PrivateRoute>
      } />
      <Route path="/bookings/:id" element={
        <PrivateRoute>
          <BookingDetail />
        </PrivateRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;