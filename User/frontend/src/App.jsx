import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard'; 
import ProfileSettings from './components/ProfileSettings'
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from "react";
import AuthContext from './context/AuthContext';
import EventFilter from './components/EventFilter';
import 'bootstrap/dist/css/bootstrap.min.css';
import Layout from './components/Layout'
import TicketBookingForm from './components/TicketBook';


function App() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Navbar /> {/* Ensure Navbar is always present */}
      <Layout>
      <Routes>
        <Route path='/hero' element={<HeroSection />} />
        <Route path='/service' element={<Services />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/services' element={<Services />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to="/hero" />} /> {/* Default route */}
        <Route path="/profile-settings" element={user ? <ProfileSettings /> : <Navigate to="/login" />} />
       <Route path="/filter" element={<EventFilter/>}></Route>
       <Route path="/ticket/booking/:userId/:eventId" element={<TicketBookingForm/>}></Route>
      </Routes>
      </Layout>
    </BrowserRouter>
    
      
      
  );
}

export default App;
