import { useState, useContext } from "react";
import AuthContext from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Eamil is "+email+"\nPasssowrd is "+password)
    try {
      await login(email, password);
    } catch (error) {
      console.error("Login failed:", error.response.data);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      Email:<input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required /><br/>
      Password:<input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required /><br/>
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
