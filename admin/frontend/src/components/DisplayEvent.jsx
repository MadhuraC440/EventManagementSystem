import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const EventsPage = () => {
  const [event, setEvent] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`http://localhost:3000/events/${id}`);
        if (!response.ok) {
          throw new Error(`Error: ${response.status} ${response.statusText}`);
        }
        const eventData = await response.json();
        setEvent(eventData);

        const imageResponse = await fetch(`http://localhost:3000/api/images/get-image/${id}`);
        const imageData = await imageResponse.json();

        setImageUrl(imageData.imageUrl);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) {
    return <div className="text-center mt-3 small-text">Loading...</div>;
  }

  if (error) {
    return <div className="alert alert-danger small-text mt-3">Error: {error}</div>;
  }

  if (!event) {
    return <div className="alert alert-warning small-text mt-3">No event found</div>;
  }

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <div className="card shadow-sm">
        <div className="card-body p-3">
          <h3 className="card-title text-center mb-2">{event.name}</h3>
          <p className="card-text text-center mb-2 small-text">
            <strong>Date of Event:</strong> {new Date(event.timeOfEvent).toLocaleString()}
          </p>
          {imageUrl && (
            <div className="text-center">
              <img
                src={`http://localhost:3000${imageUrl}`}
                alt="Event"
                className="img-fluid rounded"
                style={{ maxWidth: '100%', height: 'auto', maxHeight: '300px' }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
