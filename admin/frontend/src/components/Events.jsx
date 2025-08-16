import React, { useState, useEffect } from "react";
import axios from 'axios'
import { NavLink, useNavigate } from "react-router-dom";
function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate=useNavigate()
  useEffect(() => {
    fetchEvent()
  }, []);
  const fetchEvent = async () => {
    try {
      const response = await axios.get("http://localhost:3000/events");
      console.log(response)
      setData(response.data);
      setLoading(false)

    } catch (error) {
      console.error("Error fetching data", error);
    }
  };
  return <>
    <div>
      <h1>Events</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (<table className="table table-responsive table-hover table-info">
      <thead>
      <tr>
        <th>Event Name</th>
        <th>Time of Event</th>
        <th>Type</th>
        <th>Seats</th>
        <th>Price</th>
        <th>Posted At</th>
        <th>Last Edited</th>
        <th>Posted By</th>
        <th></th>
        <th></th>
        </tr>
      </thead>
      {data.map((item) => (
        <tbody key={item.id}>
        <tr>
            <td><NavLink to={`/display/${item._id}`}>{item.eventName}</NavLink></td>
            <td>{item.timeOfEvent}</td>
            <td>{item.type}</td>
            <td>{item.seat}</td>
            <td>{item.price}</td>
            <td>{item.postedAt}</td>
            <td>{item.lastEditedAt}</td>
            <td>{item.postedBy}</td>
            <td><button><NavLink to={`/edit/${item._id}`}>Edit</NavLink></button></td>
            <td><button onClick={async() => {await axios.delete(`http://localhost:3000/events/${item._id}`);;fetchEvent();navigate("/")}}>Delete</button></td>
            </tr>
            </tbody>
            ))}      
      </table> 
      )}
</div>
<button style={{
  backgroundColor: "#06f7c2", /* Primary button background color */
  color: "white", /* Text color */
  border: "none", /* Remove border */
  borderRadius: "5px", /* Rounded corners */
  padding: "10px 20px", /* Padding for the button */
  fontSize: "16px", /* Font size */
  cursor: "pointer", /* Pointer cursor on hover */
  textAlign: "center" /* Center the text */
}}><NavLink to='/addEvent' style={{ color: "white" }}>
  Add New Event
  </NavLink>
</button>
</>
}

export default App;
