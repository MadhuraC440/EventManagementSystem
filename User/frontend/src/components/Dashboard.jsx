import { useContext ,useState} from "react";
import { useNavigate, NavLink } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import TicketsList from "./TicketList";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(false);
  if (!user) {
    navigate("/login"); 
    return null;
  }

  return (
    <div className="dashboard-container d-flex">
      {/* Sidebar */}
      <div className="sidebar bg-dark text-white p-4">
        <h2 className="text-center mb-4">User Dashboard</h2>
        <div className="user-info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        <button 
          onClick={() => navigate("/profile-settings")}
          className="btn btn-primary w-100 my-3"
        >
          Profile Settings
        </button>
        <div>
      <button  className="btn btn-primary w-100 my-3" onClick={() => setTicket(true)}>Tickets Purchased</button>
      
    </div>
        <button 
          onClick={logout}
          className="btn btn-danger w-100 my-3"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content container-fluid p-4">
        {!ticket && <h3 className="mb-4">Upcoming Events</h3>}
        <div className="events-section bg-light p-4 rounded shadow-sm">
          {!ticket && <NavLink to="/filter" className="text-decoration-none">
            <p>Explore upcoming events and manage your schedule!</p>
          </NavLink>}
          {ticket && <TicketsList />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
