import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!role) return;
    localStorage.setItem("userRole", role);
    navigate("/" + role);
  };

  return (
    <div style={{padding:"40px", textAlign:"center"}}>
      <h2>Login</h2>

      <select onChange={(e) => setRole(e.target.value)} value={role}>
        <option value="">Select Role</option>
        <option value="farmer">Farmer</option>
        <option value="expert">Expert</option>
        <option value="public">Public</option>
        <option value="admin">Admin</option>
      </select>

      <br/><br/>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
