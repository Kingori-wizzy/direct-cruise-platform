import React, { useState, useEffect } from 'react';
import { admin } from '../services/api';

function Cruises() {
  const [cruises, setCruises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newCruise, setNewCruise] = useState({
    name: '',
    shipName: '',
    durationDays: 7,
    departurePort: '',
    basePriceUsd: 1200
  });

  useEffect(() => {
    loadCruises();
  }, []);

  const loadCruises = async () => {
    try {
      const response = await admin.getCruises();
      setCruises(response.data.data);
    } catch (error) {
      console.error('Failed to load cruises:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCruise = async (e) => {
    e.preventDefault();
    try {
      await admin.createCruise(newCruise);
      setShowForm(false);
      setNewCruise({ name: '', shipName: '', durationDays: 7, departurePort: '', basePriceUsd: 1200 });
      loadCruises();
    } catch (error) {
      console.error('Failed to create cruise:', error);
      alert('Failed to create cruise');
    }
  };

  const handleDelete = async (cruiseId) => {
    if (!window.confirm('Are you sure you want to delete this cruise? This will also delete all cabin classes.')) return;
    try {
      await admin.deleteCruise(cruiseId);
      loadCruises();
    } catch (error) {
      console.error('Failed to delete cruise:', error);
      alert('Failed to delete cruise');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 50 }}>Loading cruises...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1>Cruises</h1>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '10px 20px', backgroundColor: '#008080', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}
        >
          {showForm ? 'Cancel' : '+ Add Cruise'}
        </button>
      </div>

      {showForm && (
        <div style={{ backgroundColor: 'white', padding: 20, borderRadius: 8, border: '1px solid #ddd', marginBottom: 20 }}>
          <h3>Add New Cruise</h3>
          <form onSubmit={handleCreateCruise}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <div>
                <label>Cruise Name</label><br />
                <input type="text" value={newCruise.name} onChange={(e) => setNewCruise({...newCruise, name: e.target.value})} required style={{ width: '100%', padding: 8, marginTop: 5, borderRadius: 4, border: '1px solid #ddd' }} />
              </div>
              <div>
                <label>Ship Name</label><br />
                <input type="text" value={newCruise.shipName} onChange={(e) => setNewCruise({...newCruise, shipName: e.target.value})} required style={{ width: '100%', padding: 8, marginTop: 5, borderRadius: 4, border: '1px solid #ddd' }} />
              </div>
              <div>
                <label>Duration (Days)</label><br />
                <input type="number" value={newCruise.durationDays} onChange={(e) => setNewCruise({...newCruise, durationDays: parseInt(e.target.value)})} required style={{ width: '100%', padding: 8, marginTop: 5, borderRadius: 4, border: '1px solid #ddd' }} />
              </div>
              <div>
                <label>Departure Port</label><br />
                <input type="text" value={newCruise.departurePort} onChange={(e) => setNewCruise({...newCruise, departurePort: e.target.value})} required style={{ width: '100%', padding: 8, marginTop: 5, borderRadius: 4, border: '1px solid #ddd' }} />
              </div>
              <div>
                <label>Base Price (USD)</label><br />
                <input type="number" value={newCruise.basePriceUsd} onChange={(e) => setNewCruise({...newCruise, basePriceUsd: parseFloat(e.target.value)})} required style={{ width: '100%', padding: 8, marginTop: 5, borderRadius: 4, border: '1px solid #ddd' }} />
              </div>
            </div>
            <button type="submit" style={{ marginTop: 20, padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Create Cruise</button>
          </form>
        </div>
      )}

      <div style={{ backgroundColor: 'white', borderRadius: 8, border: '1px solid #ddd', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#f5f5f5' }}>
            <tr>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Ship</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Duration</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Departure</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Base Price</th>
              <th style={{ padding: 12, textAlign: 'left', borderBottom: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cruises.map((cruise) => (
              <tr key={cruise.id}>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{cruise.name}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{cruise.shipName}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{cruise.durationDays} days</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>{cruise.departurePort}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>${cruise.basePriceUsd}</td>
                <td style={{ padding: 12, borderBottom: '1px solid #eee' }}>
                  <button onClick={() => handleDelete(cruise.id)} style={{ padding: '4px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Cruises;