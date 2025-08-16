import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import axios from 'axios'
const TicketsList = () => { 
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const {user}=useContext(AuthContext)
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch(`http://localhost:3000/tickets`); 
        if (!response.ok) {
          throw new Error("Failed to fetch tickets");
        }
        const data = await response.json();
        
        
        const filteredTickets = data.filter(
          (ticket) => ticket.purchasedBy._id == user._id
        );

        setTickets(filteredTickets);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [user._id]);

  if (loading) return <p>Loading tickets...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Tickets Purchased</h2>
      {tickets.length === 0 ? (
        <p>No tickets found for this user.</p>
      ) : (
        <ul>
      
          {tickets
            .filter((ticket) => !ticket.cancellationTime) 
            .map((ticket) => (
              <li key={ticket._id}>
                <h3>Event: {ticket.eventName?.eventName || "Unknown Event"}</h3>
                <p>Type: {ticket.eventName?.type || "N/A"}</p>
                <p>Date: {new Date(ticket.eventName?.timeOfEvent).toLocaleString()}</p>
                <p>Number of People: {ticket.numberOfPeople}</p>
                <p>Price: ₹{ticket.eventName?.price}</p>
                <p>Purchased At: {new Date(ticket.purchasedAt).toLocaleString()}</p>
  
                <button
                  onClick={async () => {
                    try {
                      const response = await axios.patch(
                        `http://localhost:3000/tickets/${ticket._id}/cancel`
                      );
                      console.log('Ticket canceled:', response.data);
                  
                    } catch (error) {
                      console.error('Error canceling the ticket:', error);
              
                    }
                  }}
                >
                  Cancel
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
  
};

export default TicketsList;
