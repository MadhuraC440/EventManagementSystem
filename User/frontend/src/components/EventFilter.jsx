import { useState, useEffect, useContext } from "react";
import {NavLink} from 'react-router-dom'
import axios from "axios";
import AuthContext from '../context/AuthContext'
const EventFilter = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageUrls, setImageUrls] = useState({}); 
  const {user}=useContext(AuthContext)
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        let res = await axios.get("http://localhost:3000/events");
        const today = new Date();
        today.setHours(0, 0, 0, 0); 

        const upcomingEvents = res.data.filter((event) => {
          const eventDate = new Date(event.timeOfEvent);
          return eventDate >= today;
        });

        setEvents(upcomingEvents);
        setLoading(false);

  
        const urls = {};
        for (const event of upcomingEvents) {
          const res = await axios.get(`http://localhost:3000/api/images/get-image/${event._id}`);
          urls[event._id] = "http://localhost:3000"+res.data.imageUrl; 
          console.log(urls)
        }
        setImageUrls(urls);
      } catch (err) {
        setError("Failed to fetch events: " + err.message);
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Upcoming Events</h2>
      {events.length === 0 ? (
        <p>No upcoming events.</p>
      ) : (
        <ul className="space-y-4">
  {events.map((event) => (
    <li key={event._id} className="p-4 bg-white shadow-md rounded">
  <div style={{ display: "flex", alignItems: "center" }}>
    <div style={{ marginRight: "16px" }}>
      <h3 className="text-xl font-semibold">{event.eventName}</h3>
      <p>Type: {event.type}</p>
      <p>Seats: {event.seat}</p>
      <p>Price: ${event.price}</p>
      <p>Date: {new Date(event.timeOfEvent).toLocaleDateString()}</p>
      <button className="btn-primary"><NavLink to={user?`/ticket/booking/${user._id}/${event._id}`:"/login"}>Book Now</NavLink></button>
    </div>
    <img
      src={imageUrls[event._id] || "/placeholder-image.jpg"} 
      alt={`${event.eventName}`}
      style={{ width: "50%", height: "50%" }} 
    />
  </div>
</li>

  ))}
</ul>

      )}
    </div>
  );
};

export default EventFilter;
