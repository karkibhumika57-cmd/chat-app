import { useState } from "react";
import { Link } from "react-router-dom";
import axios from 'axios'
import './Login.css'

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function Refresh(e) {
    e.preventDefault();
    //axios call it will send to backend this request via axios
    try{
    const res = await axios.post('https://chat-app-2tqa.onrender.com/api/auth/register',{
      username,
      password
    })
    alert(res.data.message);
    window.location.href = "/login";
  }
  catch(error){
    console.log(error.response.data.message);
    alert(error.response.data.message)
  }
    
  
  }

  

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={Refresh}>
        <h1>Register</h1>

        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Register</button>
        <Link to="/login">No account? Login</Link>
      </form>
    </div>
  );
}

export default Register;