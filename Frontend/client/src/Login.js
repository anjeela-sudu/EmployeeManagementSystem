import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();


  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
  "http://localhost:5000/api/auth/login",
  {
    username,
    password
  }
);


      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);


      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "Welcome Admin",
        timer: 1500,
        showConfirmButton: false
      });


      navigate("/dashboard");


    } catch(error){

      Swal.fire({
        icon:"error",
        title:"Login Failed",
        text:"Invalid Username or Password"
      });

    }

  };


  return (

    <div className="login-container">

      <div className="login-box">

        <h2>Admin Login</h2>


        <form onSubmit={handleLogin}>


          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />


          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />


          <button type="submit">
            Login
          </button>


        </form>


      </div>


    </div>

  );

}

export default Login;