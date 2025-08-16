import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const EditEvent = () => {
  const { id } = useParams();
  const [event, setEvent] = useState({
    eventName: "",
    timeOfEvent: "",
    type: "",
    seat: 0,
    price: 0,
    postedBy: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEventData = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/events/${id}`);
        setEvent(data);
      } catch (error) {
        console.error("Error fetching event data", error);
      }
    };
    fetchEventData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEvent({ ...event, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3000/events/${id}`, event);
    navigate('/');
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-3">Edit Event</h2>
      <form onSubmit={handleSubmit} className="shadow-sm p-3 rounded bg-light">
        <div className="mb-2">
          <label className="form-label">Event Name</label>
          <input
            name="eventName"
            value={event.eventName}
            onChange={handleChange}
            placeholder="Enter name of event"
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Date and Time of Event</label>
          <input
            name="timeOfEvent"
            type="datetime-local"
            value={event.timeOfEvent}
            onChange={handleChange}
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Type</label>
          <input
            name="type"
            value={event.type}
            onChange={handleChange}
            placeholder="Enter type of event"
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Seats</label>
          <input
            name="seat"
            type="number"
            value={event.seat}
            onChange={handleChange}
            placeholder="Enter available seats"
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Price</label>
          <input
            name="price"
            type="number"
            value={event.price}
            onChange={handleChange}
            placeholder="Enter cost"
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Posted By</label>
          <input
            name="postedBy"
            type="email"
            value={event.postedBy}
            onChange={handleChange}
            placeholder="Enter email"
            className="form-control form-control-sm"
            required
          />
        </div>
        <div className="text-center">
          <button type="submit" className="btn btn-sm btn-primary">
            Save Event
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditEvent;
