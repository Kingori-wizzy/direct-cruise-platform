import React, { useState, useEffect } from 'react';
import { admin } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalRevenue: 0,
    pendingEscrow: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await admin.getDashboard();
      setStats(response.data.data);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Users', value: stats.totalUsers },
    { name: 'Bookings', value: stats.totalBookings },
    { name: 'Revenue (USD)', value: stats.totalRevenue },
    { name: 'Escrow (USD)', value: stats.pendingEscrow }
  ];

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 50 }}>Loading dashboard...</div>;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to the Direct Cruise Admin Dashboard. Monitor your platform from here.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 30 }}>
        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, border: '1px solid #ddd', textAlign: 'center' }}>
          <h3 style={{ margin: 0, color: '#666' }}>Total Users</h3>
          <p style={{ fontSize: 36, margin: '10px 0', color: '#008080' }}>{stats.totalUsers}</p>
        </div>
        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, border: '1px solid #ddd', textAlign: 'center' }}>
          <h3 style={{ margin: 0, color: '#666' }}>Total Bookings</h3>
          <p style={{ fontSize: 36, margin: '10px 0', color: '#008080' }}>{stats.totalBookings}</p>
        </div>
        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, border: '1px solid #ddd', textAlign: 'center' }}>
          <h3 style={{ margin: 0, color: '#666' }}>Total Revenue</h3>
          <p style={{ fontSize: 36, margin: '10px 0', color: '#008080' }}>${stats.totalRevenue}</p>
        </div>
        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, border: '1px solid #ddd', textAlign: 'center' }}>
          <h3 style={{ margin: 0, color: '#666' }}>Pending Escrow</h3>
          <p style={{ fontSize: 36, margin: '10px 0', color: '#008080' }}>${stats.pendingEscrow}</p>
        </div>
      </div>

      <div style={{ marginTop: 30, backgroundColor: 'white', padding: 20, borderRadius: 8, border: '1px solid #ddd' }}>
        <h3>Platform Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#008080" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;