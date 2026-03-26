import { useState } from 'react';
import { authFetch } from '../context/AuthContext';

const BookingForm = ({ onSuccess }) => {
  const [passengerName, setPassengerName] = useState('');
  const [busId, setBusId] = useState('');
  const [seatsBooked, setSeatsBooked] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    setStatus('Checking availability...');

    try {
      const response = await authFetch('http://localhost:8080/api/book', {
        method: 'POST',
        body: JSON.stringify({
          passengerName,
          busId: parseInt(busId, 10),
          seatsBooked: parseInt(seatsBooked, 10)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to book ticket');
      }

      setSuccess(`Ticket booked successfully for ${data.passengerName}! Booking ID: ${data.id}`);
      setPassengerName('');
      setBusId('');
      setSeatsBooked(1);
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-form-container">
      <h2>Book a Ticket</h2>
      {error && <div className="error-alert">{error}</div>}
      {success && <div className="success-alert">{success}</div>}
      
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label htmlFor="passengerName">Passenger Name:</label>
          <input
            type="text"
            id="passengerName"
            value={passengerName}
            onChange={(e) => setPassengerName(e.target.value)}
            required
            placeholder="John Doe"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="busId">Bus ID:</label>
          <input
            type="number"
            id="busId"
            value={busId}
            onChange={(e) => setBusId(e.target.value)}
            required
            placeholder="1"
            min="1"
          />
        </div>

        <div className="form-group">
          <label htmlFor="seatsBooked">Seats to Book:</label>
          <input
            type="number"
            id="seatsBooked"
            value={seatsBooked}
            onChange={(e) => setSeatsBooked(e.target.value)}
            required
            placeholder="1"
            min="1"
          />
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? (status || 'Processing...') : 'Book Ticket'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
