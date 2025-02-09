import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './../styles/acheivment.css';
import { FaArrowLeft } from "react-icons/fa6";

const Achievement = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const loggedUserEmail = queryParams.get("email");
  const [students, setStudents] = useState([]);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    // Fetch leaderboard data
    fetch("https://hack-25-server.onrender.com/leaderboard")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStudents(data.users);
        }
      });

    // Fetch user details if the logged-in user email is available
    if (loggedUserEmail) {
      fetch("https://hack-25-server.onrender.com/user-details", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loggedUserEmail })
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setUserDetails(data);
        }
      });
    }
  }, [loggedUserEmail]);

  return (
    <div className="leaderboard">
      <span 
      className="arrow" 
      onClick={() => navigate("/")} // Replace with your target route
      style={{ cursor: "pointer" }}
    >
      <FaArrowLeft />
    </span>
      <ul class="backgroundz">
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
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
   <li></li>
</ul>
      <h1>Student Leaderboard</h1>
      
      <table>
        <thead>
          <tr>
            <th className="rank">Rank</th>
            <th className="name">Name</th>
            <th className="dc">Dopecoins</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <React.Fragment key={student._id}>
              <tr className={student.email === loggedUserEmail ? "highlighted" : ""}>
                <td>{index + 1}</td>
                <td className="usrname">{student.username}</td>
                <td>{student.dopecoins}</td>
              </tr>

              {/* Show additional performance details for the logged-in user */}
              {student.email === loggedUserEmail && userDetails && (
                <tr className="expanded">
                  <td colSpan="3" className="excc">
                    <h3>Your Performance:</h3>
                    <ul>
                      {userDetails.user.quizzes.map((quiz, i) => (
                        <li key={i}>
                          <strong>{quiz.topic}:</strong> {quiz.correctAnswers} points
                        </li>
                      ))}
                    </ul>
                    {userDetails.weakestTopic && (
                      <p className="weakest">
                        You should improve in <strong>{userDetails.weakestTopic.topic}</strong> for more Dopecoins.
                      </p>
                    )}
                    <button className="quiz-btn" onClick={() => navigate("/mcr")}>
                      Take a Quiz
                    </button>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Achievement;
