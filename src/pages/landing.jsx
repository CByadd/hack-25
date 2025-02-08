import React from "react";
import "./../styles/landing.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

function Landing() {
  const navigate = useNavigate();
  return (
    <div className="App">
      <div className="landing-page">
        <div className="left-section">
          <img
            src="https://media.istockphoto.com/id/1425235236/photo/side-view-of-youthful-african-american-schoolboy-working-in-front-of-laptop.jpg?s=612x612&w=0&k=20&c=-mIYq_YHruqvNr5DZ4GMf7BrwKNug3M3U_JwLnIxvLU="
            alt="Landing"
            className="landing-image"
          />
        </div>
        <div className="right-section">
          <div className="content">
            <h1>Welcome to our WONDERLEARN</h1>
            <p>Inspiring Young Minds, One Lesson at a Time!</p>
            <div className="buttons">
              <button className="login-btn" onClick={() => navigate("/login")}>
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
