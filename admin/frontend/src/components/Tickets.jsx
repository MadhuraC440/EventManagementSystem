import React, { useEffect, useState } from 'react';

const Tickets = () => {
  const [data, setData] = useState([]);


  useEffect(() => {
    fetch('http://localhost:3000/tickets') 
      .then((response) => response.json())
      .then((events) => setData(events))
      .catch((error) => console.error('Error fetching data:', error));
  }, []);

  return (
    <div>
      <h1>Event Details</h1>
      <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Username</th>
            <th>Event Name</th>
            <th>Number of People</th>
            <th>Cancellation Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item._id}>
              <td>{item.purchasedBy.username}</td>
              <td>{item.eventName.eventName}</td>
              <td>{item.numberOfPeople}</td>
              <td>{item.cancellationTime ? 'Cancelled' : 'Not Cancelled'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Tickets;
