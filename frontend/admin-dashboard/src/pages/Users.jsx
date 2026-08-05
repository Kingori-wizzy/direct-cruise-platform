import React, { useState, useEffect } from 'react';
import { admin } from '../services/api';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await admin.getUsers();
      setUsers(response.data.data);
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await admin.deleteUser(userId);
      loadUsers();
    } catch (error) {
      console.error('Failed to delete user:', error);
      alert('Failed to delete user');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 50 }}>Loading users...</div>;
  }

  return (
    <div>
      <h1>Users</h1>
      <p>Manage all registered users on the platform.</p>

      <div style={{ backgroundColor: 'white', borderRadius: 8, border: '1px solid #ddd', overflow: 'hidden', marginTop: 20 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>ID</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Email</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Role</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Verified</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{user.id.substring(0, 8)}...</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{user.fullName || '-'}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{user.email}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{user.role}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{user.isVerified ? 'Yes' : 'No'}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>
                  <button 
                    onClick={() => handleDelete(user.id)} 
                    style={{ padding: '4px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
                    disabled={user.role === 'admin'}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;