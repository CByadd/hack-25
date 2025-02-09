import React from "react";
import "./../styles/landing.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Navbar from "../layouts/Navbar";

function Landing() {
  const navigate = useNavigate();
  return (
    <div className="App">
      <Navbar/>
      <div className="landing-page">
        <div className="left-section">
          <img
            src="https://mediasource.blueconic.net/rest/v2/contentStores/73f4442e-d09a-4402-a683-cf782d8f61b6/items/https:%252F%252Fwww.libraryjournal.com%252F%253FdetailStory=Opening-the-Books-on-Open-Educational-Resources%2523/image?etag=1627592948535"
            alt="Landing"
            className="landing-image"
          />
        </div>
        <div className="right-section">
          <div className="content">
            <h1>Welcome!</h1>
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
