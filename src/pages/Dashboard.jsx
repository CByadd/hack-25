import React from "react";
import './../styles/Dashboard.css';
const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <header>
          <h2>Welcome To Your Dashboard</h2>
          <span className="date">8th July 2022, Friday</span>
        </header>
        <section className="banner">
          <div className="banner-text">
            <h3>Good Morning</h3>
            <p>
              You've learned <span>70%</span> of your goal this week! Keep it up and improve your results!
            </p>
          </div>
          <div className="banner-image">
          </div>
        </section>
        <div className="progress-section">
          <div className="latest-progress">
            <h4>Latest Progress</h4>
            <ul>
              <li><span>Topic 1 - HTML</span> <div className="progress-bar html"></div> 18%</li>
              <li><span>Topic 2 - CSS</span> <div className="progress-bar css"></div> 10%</li>
              <li><span>Topic 3 - JavaScript</span> <div className="progress-bar js"></div> 35%</li>
              <li><span>Topic 4 - Python</span> <div className="progress-bar python"></div> 10%</li>
              <li><span>Topic 5 - Bootstrap</span> <div className="progress-bar bootstrap"></div> 45%</li>
              <li><span>Topic 6 - React</span> <div className="progress-bar react"></div> 45%</li>
            </ul>
          </div>

          <div className="study-time">
            <h4>Time spent on Studying</h4>
            <div className="bar-chart">
              <div className="bar mon"></div>
              <div className="bar tue"></div>
              <div className="bar wed"></div>
              <div className="bar thu"></div>
              <div className="bar fri"></div>
              <div className="bar sat"></div>
              <div className="bar sun"></div>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <aside className="user-profile">
          {/* <img src={profilePic} alt="Profile" className="profile-pic" /> */}
          <h3>Akinbohun Ifedayo</h3>
          <p>Student</p>

          {/* Skill Levels */}
          <div className="skills">
            <div className="skill">
              <span className="skill-name">English</span>
              <span className="skill-level">Maths</span>
              <div className="progress skill-english"></div>
            </div>
            <div className="skill">
              <span className="skill-name">Html</span>
              <span className="skill-level">CSS</span>
              <div className="progress skill-yoruba"></div>
            </div>
          </div>

          {/* Reminders */}
          <div className="reminders">
            <h4>Reminders</h4>
            <ul>
              <li><span className="time">4pm</span> Python test - Wednesday</li>
              <li><span className="time">10am</span> Bootstrap test - Thursday</li>
              <li><span className="time">2pm</span> React - Friday</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;