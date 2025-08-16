import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const TicketBook = () => {
  const { eventId, userId } = useParams(); 
  const [eventName, setEventName] = useState("");
  const [purchasedBy, setPurchasedBy] = useState("");
  const [numberOfPeople, setNumberOfPeople] = useState("");

  useEffect(() => {

    axios.get(`http://localhost:3000/events/${eventId}`)
      .then((response) => {
        setEventName(response.data.eventName); 
      })
      .catch((error) => {
        console.error("Error fetching event name:", error);
      });


    axios.get(`http://localhost:4000/auth/${userId}`)
      .then((response) => {
        setPurchasedBy(response.data.username); 
      })
      .catch((error) => {
        console.error("Error fetching user name:", error);
      });
  }, [eventId, userId]);

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Number of People:", numberOfPeople);
    alert(`Booking successful for Event: ${eventName}, User: ${purchasedBy}`);
    await axios.post(`http://localhost:3000/tickets/buy`,{userId,eventId,numberOfPeople})
  };

  return (
    <div className="ticket-booking-form">
      <h2>Ticket Booking Form</h2>
      <p>Event Name: {eventName}</p>
      <p>User Name: {purchasedBy}</p>
      <form onSubmit={handleSubmit}>
        <label>
          Number of People:
          <input
            type="number"
            value={numberOfPeople}
            onChange={(e) => setNumberOfPeople(e.target.value)}
            required
          />
        </label><br/>
        <button type="submit" className="btn-primary">
          Book Tickets
        </button>
      </form>
    </div>
  );
};

export default TicketBook;
