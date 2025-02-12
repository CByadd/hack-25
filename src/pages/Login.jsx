import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./../styles/login.css";
import { FaArrowLeft } from "react-icons/fa6";

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    username: "", 
    email: "",
    age: "",
    grade: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (isRegister && formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }
  
    try {
      const endpoint = isRegister
        ? "https://hack-25-server.onrender.com/register"
        : "https://hack-25-server.onrender.com/login";
  
      const { data } = await axios.post(endpoint, formData);
  
      if (data.success) {
        if (isRegister) {
          setMessage("Registration successful! Please login.");
          setIsRegister(false);  // Switch back to login mode
          setFormData({          // Clear the form
            username: "",
            email: "",
            age: "",
            grade: "",
            password: "",
            confirmPassword: "",
          });
        } else {
          localStorage.setItem("user", JSON.stringify(data.user));
          navigate("/dash"); 
        }
      } else {
        setMessage(data.message || "An error occurred");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "An error occurred");
    }
  };
  

  return (
   <div className="total">
    <span 
          className="arrow" 
          onClick={() => navigate("/")} 
          style={{ cursor: "pointer" }}
        >
          <FaArrowLeft />
        </span>
     <div className="container">
      <h2>{isRegister ? "Register" : "Login"}</h2>
      <form onSubmit={handleSubmit} className="form">
        {isRegister && (
          <>
            <input
              type="text"
              name="username"
              placeholder="Full Name"
              onChange={handleChange}
              required
              className="input"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              onChange={handleChange}
              required
              className="input"
            />
            
          </>
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="input"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="input"
        />
        {isRegister && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
            className="input"
          />
        )}
        <button type="submit" className="btn">
          {isRegister ? "Register" : "Login"}
        </button>
      </form>
      {message && <p className="message">{message}</p>}

      <p className="toggle-text">
        {isRegister ? "Already have an account?" : "New user?"}{" "}
        <button
          onClick={() => setIsRegister(!isRegister)}
          className="toggle-btn"
        >
          {isRegister ? "Login Here" : "Register Here"}
        </button>
      </p>
    </div>
   </div>
  );
};

export default Login;
