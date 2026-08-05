import React, { useState, useEffect } from 'react';
import { admin } from '../services/api';

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await admin.getBookings();
      setBookings(response.data.data);
    } catch (error) {
      console.error('Failed to load bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'draft': return '#ffc107';
      case 'confirmed': return '#17a2b8';
      case 'paid': return '#28a745';
      case 'completed': return '#008080';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 50 }}>Loading bookings...</div>;
  }

  return (
    <div>
      <h1>Bookings</h1>
      <p>Monitor and manage all customer bookings.</p>

      <div style={{ backgroundColor: 'white', borderRadius: 8, border: '1px solid #ddd', overflow: 'hidden', marginTop: 20 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Customer</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Total</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Status</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{booking.id.substring(0, 8)}...</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{booking.User?.fullName || booking.User?.email || '-'}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>${booking.totalPrice}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>
                  <span style={{ padding: '4px 8px', borderRadius: 4, backgroundColor: getStatusColor(booking.status), color: 'white', fontSize: 12 }}>
                    {booking.status}
                  </span>
                </td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{new Date(booking.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Bookings;