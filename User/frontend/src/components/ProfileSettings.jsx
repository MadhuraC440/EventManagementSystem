import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import axios from "axios";

const ProfileSettings = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.put("http://localhost:4000/auth/update-profile", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      }, {
        headers: { "x-auth-token": localStorage.getItem("token") },
      });

      setUser(res.data.user);
      alert("Profile updated successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Profile Settings</h2>
        <form onSubmit={handleSubmit}>
          Username:<input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-2 border mb-2 rounded"
          /><br/>
          E-mail:<input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border mb-2 rounded"
          /><br/>
          New Password:<input
            type="password"
            name="password"
            placeholder="New Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border mb-2 rounded"
          /><br/>
          Confirm Password:<input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full p-2 border mb-2 rounded"
          /><br/>
          <button className="w-full bg-blue-500 text-white p-2 rounded">Update Profile</button>
        </form>
        <button onClick={() => navigate("/dashboard")} className="mt-2 w-full bg-gray-500 text-white p-2 rounded">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ProfileSettings;
