import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./../styles/Dashboard.css";
import { FaArrowLeft } from "react-icons/fa6";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [dopeCoins, setDopeCoins] = useState(0);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
    } else {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      fetchUserData(userData.email);
    }
  }, [navigate]);

  const fetchUserData = async (email) => {
    try {
      const response = await axios.post("https://hack-25-server.onrender.com/get-user", { email });
      if (response.data.success) {
        const userData = response.data.user;
        setQuizzes(userData.quizzes);

        // Calculate Dopecoins (1 correct answer = 10 Dopecoins)
        const totalCoins = userData.quizzes.reduce((sum, quiz) => sum + quiz.correctAnswers * 10, 0);
        setDopeCoins(totalCoins);

        // Store full user details in localStorage for the QuizApp
        localStorage.setItem("user", JSON.stringify(userData));
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  const handleStartQuiz = () => {
    navigate("/mcr");
  };

  const handleViewAchievements = () => {
    if (user) {
      navigate(`/ach?email=${user.email}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <div className="dashboard-container">
      <span 
      className="arrow" 
      onClick={() => navigate("/")} // Replace with your target route
      style={{ cursor: "pointer" }}
    >
      <FaArrowLeft />
    </span>
      <ul class="backgroundx">
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
</ul>
      <div className="dashboard-content">
        <header>
          <h2>Welcome, {user.username}!</h2>
          <span className="date">{new Date().toDateString()}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </header>

        <section className="user-stats">
          <h3>Total Dopecoins: {dopeCoins} 🪙</h3>
        </section>

        <section className="quiz-history">
          <h3>Quiz History</h3>
          <ul>
            {quizzes.length > 0 ? (
              quizzes.map((quiz, index) => (
                <li key={index}>
                  <span>{quiz.topic}</span> - 
                  <span> {quiz.correctAnswers} Correct Answers</span> - 
                  <span> {new Date(quiz.date).toLocaleDateString()}</span>
                </li>
              ))
            ) : (
              <p>No quizzes attempted yet.</p>
            )}
          </ul>
        </section>

        <div className="dashboard-buttons">
          <button className="start-quiz-btn" onClick={handleStartQuiz}>Start New Quiz</button>
          <button className="achievement-btn" onClick={handleViewAchievements}>View Achievements</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
