import { useState, useEffect } from 'react';
import { authFetch } from '../context/AuthContext';

const BusList = ({ refreshTrigger }) => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBuses = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await authFetch('http://localhost:8080/api/buses');
        if (!response.ok) {
          throw new Error('Failed to fetch buses');
        }
        const data = await response.json();
        setBuses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, [refreshTrigger]);

  if (loading) return <div className="loading">Loading buses...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;
  if (buses.length === 0) return <div className="empty-message">No buses available. Please add some on the backend!</div>;

  return (
    <div className="bus-list">
      <h2>Available Buses</h2>
      <div className="bus-grid">
        {buses.map(bus => (
          <div key={bus.id} className="bus-card">
            <h3>{bus.name}</h3>
            <p><strong>ID:</strong> {bus.id}</p>
            <p><strong>Route:</strong> {bus.source} &rarr; {bus.destination}</p>
            <p><strong>Seats Available:</strong> <span className={bus.availableSeats > 0 ? "seats-avail" : "seats-full"}>{bus.availableSeats} / {bus.totalSeats}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusList;
