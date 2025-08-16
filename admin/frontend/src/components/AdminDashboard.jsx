import React, { useState } from 'react';


import Events from './Events'
import Tickets from './Tickets'
import Users from './Users'
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('tickets'); 

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.sidebarHeader}>Admin Dashboard</h2>
        <ul style={styles.sidebarLinks}>
          <li>
            <button
              style={activeTab === 'tickets' ? styles.activeLink : styles.link}
              onClick={() => setActiveTab('tickets')}
            >
              Tickets
            </button>
          </li>
          <li>
            <button
              style={activeTab === 'events' ? styles.activeLink : styles.link}
              onClick={() => setActiveTab('events')}
            >
              Events
            </button>
          </li>
          <li>
            <button
              style={activeTab === 'users' ? styles.activeLink : styles.link}
              onClick={() => setActiveTab('users')}
            >
              Users
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content Area */}
      <div style={styles.mainContent}>
        {activeTab === 'tickets' && <Tickets />}
        {activeTab === 'events' && <Events />}
        {activeTab === 'users' && <Users/>} 
      </div>
    </div>
  );
};



const styles = {
  container: {
    display: 'flex',
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  sidebar: {
    width: '250px',
    backgroundColor: '#2D3748',
    color: 'white',
    padding: '20px',
  },
  sidebarHeader: {
    fontSize: '20px',
    marginBottom: '20px',
  },
  sidebarLinks: {
    listStyleType: 'none',
    padding: 0,
  },
  link: {
    backgroundColor: '#4A5568',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    textAlign: 'left',
    width: '100%',
    margin: '5px 0',
    cursor: 'pointer',
    borderRadius: '5px',
    outline: 'none',
  },
  activeLink: {
    backgroundColor: '#3182CE',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    textAlign: 'left',
    width: '100%',
    margin: '5px 0',
    cursor: 'pointer',
    borderRadius: '5px',
    outline: 'none',
  },
  mainContent: {
    flex: 1,
    padding: '20px',
    backgroundColor: '#EDF2F7',
  },
};

export default AdminDashboard;
