import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";


 function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
console.log("Username:", username);

  const navigate = useNavigate();

 async function Refresh(e) {
    e.preventDefault();
        //axios call it will send to backend this request via axios
    try{
    const res = await axios.post(
  "https://chat-app-2tqa.onrender.com/api/auth/login",
  {
    username,
    password,
  }
);
    setToken(res.data.token);
    localStorage.setItem('token',res.data.token)
    console.log(res.data.token);
    console.log(res.data.message)
    navigate('/chat');
  }
  catch(error){
    console.log(error.response.data.message);
  }
    
  
  
  }



  return (
    <div className="login-container">
      <form className="login-form" onSubmit={Refresh}>
        <h1>Login</h1>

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

        <button type="submit">Login</button>

        <Link to="/register">No account? Register</Link>
      
      </form>
    </div>
  );
}

export default Login;