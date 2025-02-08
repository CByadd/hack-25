import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import './../styles/acheivment.css';
const Achievement = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const loggedUserEmail = queryParams.get("email");
  const [students, setStudents] = useState([]);
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    fetch("https://hack-25-server.onrender.com/leaderboard")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStudents(data.users);
        }
      });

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
      <h1>Student Leaderboard</h1>
      <table>
        <thead className="thedu">
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Dopecoins</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <React.Fragment key={student._id}>
              <tr className={student.email === loggedUserEmail ? "highlighted" : ""}>
                <td>{index + 1}</td>
                <td>{student.username}</td>
                <td>{student.dopecoins}</td>
              </tr>
              {student.email === loggedUserEmail && userDetails && (
                <tr className="expanded">
                  <td colSpan="3">
                    <h3>Your Performance:</h3>
                    <ul>
                      {userDetails.user.quizzes.map((quiz, i) => (
                        <li key={i}>
                          <strong>{quiz.topic}:</strong> {quiz.correctAnswers} correct answers
                        </li>
                      ))}
                    </ul>
                    {userDetails.weakestTopic && (
                      <p className="weakest">
                        You can improve in: <strong>{userDetails.weakestTopic.topic}</strong>
                      </p>
                    )}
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
