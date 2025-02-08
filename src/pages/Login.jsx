import React, { useState } from "react";
import axios from "axios"; // Import the CSS file
import './../styles/login.css';
const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    grade: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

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
        ? "http://localhost:5000/register"
        : "http://localhost:5000/login";
      const { data } = await axios.post(endpoint, formData);
      setMessage(data.message || "Success");
    } catch (error) {
      setMessage(error.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div className="container">
      <h2>{isRegister ? "Register" : "Login"}</h2>
      <form onSubmit={handleSubmit} className="form">
        {isRegister && (
          <>
            <input
              type="text"
              name="name"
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
            <input
              type="text"
              name="grade"
              placeholder="Grade"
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
  );
};

export default Login;
