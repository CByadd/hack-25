import React, { useState,useEffect } from "react";
import Groq from "groq-sdk";
import './../styles/qizapp.css';
import Navbar from "../layouts/Navbar";
import { useLocation ,useNavigate} from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";

const groq = new Groq({
  apiKey: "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",
  dangerouslyAllowBrowser: true,
});



const QuizApp = () => {
  const [topic, setTopic] = useState("");
  const [grade, setGrade] = useState("");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [quizEnded, setQuizEnded] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [askedQuestions, setAskedQuestions] = useState(new Set());
  const [score, setScore] = useState(0); // New state to track correct answers
  const [showBreakReminder, setShowBreakReminder] = useState(false);
  const [quizStartTime, setQuizStartTime] = useState(null);
  const [countdown, setCountdown] = useState(.05 * 60);
 
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Fetch user details on component mount
  useEffect(() => {
    // First, check if user data was passed via navigation
    let userData = location.state?.user;

    // If not found, try retrieving it from localStorage
    if (!userData) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        userData = JSON.parse(storedUser);
      }
    }

    // If still no user data, redirect to login
    if (!userData) {
      navigate("/login");
    } else {
      setUser(userData);
    }
  }, [location, navigate]);

  useEffect(() => {
    if (quizStarted) {
      setQuizStartTime(Date.now());
      const timer = setTimeout(() => {
        setShowBreakReminder(true);
      }, .04 * 60 * 1000); // 40 minutes

      return () => clearTimeout(timer);
    }
  }, [quizStarted]);

  useEffect(() => {
    let countdownTimer;
    if (showBreakReminder) {
      countdownTimer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownTimer);
            closeModal();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(countdownTimer);
  }, [showBreakReminder]);

 

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  useEffect(() => {
    if (quizStarted) {
      setQuizStartTime(Date.now());
      const timer = setTimeout(() => {
        setShowBreakReminder(true);
      }, .03 * 60 * 1000); // 13 minutes

      return () => clearTimeout(timer);
    }
  }, [quizStarted]);

  const closeModal = () => {
    setShowBreakReminder(false);
    setQuizStartTime(Date.now()); // Reset the timer when dismissed
  };
  const fetchQuestion = async (retryCount = 0) => {
    if (!topic.trim()) {
      setFeedback("⚠️ Please enter a valid topic!");
      return;
    }
  
    if (retryCount > 5) {
      setFeedback("⚠️ Unable to find a unique question. Try a different topic.");
      return;
    }
  
    setLoading(true);
    setFeedback("");
  
    try {
      const uniqueID = Math.random().toString(36).substring(7);
  
      const response = await groq.chat.completions.create({
        model: "gemma2-9b-it",
        messages: [
          { role: "system", content: "You are an AI quiz master." },
          {
            role: "user",
            content: `Create a fresh and unique multiple-choice quiz question for a ${grade} grade student on the topic: "${topic}". 
            Ensure the question difficulty aligns with ${grade} grade level.
  
            - For 9th grade, keep questions basic and concept-driven.
            - For 10th grade, introduce slight complexity.
            - For 11th grade, focus on critical thinking.
            - For 12th grade, introduce real-world applications.
  
            The output should be **unique each time** and use this identifier: ${uniqueID}.
  
            **Format:**
            Question: <Your Question>
            A. <Option 1>
            B. <Option 2>
            C. <Option 3>
            D. <Option 4>
            Correct Answer: <A/B/C/D>
            Explanation: <Short Explanation>`,
          },
        ],
      });
  
      if (response.choices?.length) {
        const responseText = response.choices[0].message.content;
        const lines = responseText.split("\n").map((line) => line.trim());
  
        const questionText = lines.find((line) => line.startsWith("Question:"))?.replace("Question:", "").trim();
        const optionsArray = lines
          .filter((line) => /^[A-D]\.\s/.test(line))
          .map((line) => line.replace(/^[A-D]\.\s*/, "").trim());
  
        const correctAnswerMatch = responseText.match(/Correct Answer:\s*([A-D])/);
        const explanationMatch = responseText.match(/Explanation:\s*(.*)/);
  
        if (questionText && optionsArray.length === 4 && correctAnswerMatch && explanationMatch) {
          if (askedQuestions.has(questionText)) {
            console.warn("Duplicate question detected! Retrying...");
            fetchQuestion(retryCount + 1);
            return;
          }
  
          const newQuestion = {
            text: questionText,
            options: optionsArray,
            correctAnswer: correctAnswerMatch[1],
            explanation: explanationMatch[1].trim(),
            selectedAnswer: null,
          };
  
          setQuestions((prev) => [...prev, newQuestion]);
          setAskedQuestions((prev) => new Set(prev).add(questionText));
          setQuizStarted(true);
        } else {
          console.warn("Unexpected response format! Retrying...");
          fetchQuestion(retryCount + 1);
        }
      } else {
        console.warn("Unexpected response! Retrying...");
        fetchQuestion(retryCount + 1);
      }
    } catch (error) {
      console.error("Error fetching question:", error);
      setFeedback("❌ Failed to fetch question. Check API credentials or try later.");
    } finally {
      setLoading(false);
    }
  };
  

  const handleAnswerClick = (index, choice) => {
    setQuestions((prevQuestions) =>
      prevQuestions.map((q, i) => {
        if (i === index && q.selectedAnswer === null) {
          if (choice === q.correctAnswer) setScore((prevScore) => prevScore + 1);
          return { ...q, selectedAnswer: choice };
        }
        return q;
      })
    );
  };

  const endQuiz = () => {
    setQuizEnded(true);
    setFeedback("📌 Quiz Ended.");
  };

  const saveQuizData = async () => {
    if (!user) return;
  
    try {
      await fetch("https://hack-25-server.onrender.com/save-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          topic,
          correctAnswers: score,
        }),
      });
    } catch (error) {
      console.error("Error saving quiz data:", error);
    }
  };
  
  // Call when quiz ends
  useEffect(() => {
    if (quizEnded) {
      saveQuizData();
    }
  }, [quizEnded]);

  return (
    <div className="maincontainer">
      <ul class="backgrounds">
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

<span 
      className="arrow" 
      onClick={() => navigate("/dash")} // Replace with your target route
      style={{ cursor: "pointer" }}
    >
      <FaArrowLeft />
    </span>
        
      <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1739069016/ggg-removebg-preview_npjaz4.png" alt="logo" className="logob"/>
      <h2>Welcome,{user?.username}!</h2>

      {showBreakReminder && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            className="modall"
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h3>⏳ Take a Break!</h3>
          
            <p>
              You've been attending the test for over 40 minutes. It's time to
              take a short break. 🚶‍♂️
            </p>
            <h4>
              Break Time Remaining:
            </h4>
            <strong>{formatTime(countdown)}</strong>
          </div>
        </div>
      )}

      {/* Score Display in the top-right corner */}
      <div style={{ position: "absolute", top: "10px", right: "10px", backgroundColor: "#f0f0f0", padding: "10px", borderRadius: "5px", fontSize: "16px" }}>
        ✅ {score} / {questions.length} Correct
      </div>

      {!quizStarted && !quizEnded && (
  <>
    <label style={{ display: "block", marginBottom: "10px" }}>
      Enter Grade:
      <input
        type="text"
        value={grade}
        className="acav"
        onChange={(e) => setGrade(e.target.value)}
        placeholder="Type Your Academic Status.."
        style={{ marginLeft: "10px", padding: "5px" }}
      />
    </label>

    <input
      type="text"
      value={topic}
      onChange={(e) => setTopic(e.target.value)}
      placeholder="Enter Question topic"
      className="inpuo"
    />
    <button onClick={fetchQuestion} disabled={loading}>
      {loading ? "Loading..." : "Start Quiz"}
    </button>
  </>
)}


      {quizStarted && !quizEnded && (
        <div className="quest">
          {questions.map((q, index) => (
            <div key={index} style={{ marginBottom: "30px", textAlign: "center",marginbottom:"10px" }} >
             <span className="questbo"> <h3>Q{index + 1}: {q.text}</h3></span>

              <div>
                {q.options.map((option, optIndex) => {
                  const letter = String.fromCharCode(65 + optIndex);
                  return (
                    <p
                      key={letter}
                      onClick={() => handleAnswerClick(index, letter)}
                      style={{
                        cursor: "pointer",
                        padding: "10px",
                        margin: "5px auto",
                        backgroundColor:
                          q.selectedAnswer === letter
                            ? letter === q.correctAnswer
                              ? "lightgreen"
                              : "lightcoral"
                            : "#f0f0f0",
                        border: "1px solid black",
                        borderRadius: "5px",
                      }}
                    >
                      {letter}. {option}
                    </p>
                  );
                })}
              </div>

        <span className="exhold">
        {q.selectedAnswer && (
  <p className={q.selectedAnswer === q.correctAnswer ? "correct" : "incorrect"}>
    {q.selectedAnswer === q.correctAnswer
      ? "✅ Correct!"
      : `❌ Incorrect. The correct answer is: ${q.correctAnswer}`}
  </p>
)}
{q.selectedAnswer && q.explanation && (
  <p className="explanation">ℹ️ Explanation: {q.explanation}</p>
)}
        </span>

            </div>
          ))}
        </div>
      )}

      {feedback && <p>{feedback}</p>}

      {!quizEnded && quizStarted && (
        <div style={{ marginTop: "20px" }} className="buttcon">
          <button className="buttk" onClick={fetchQuestion}>Next Question</button>
          <button className="buttk" onClick={endQuiz}>End Quiz</button>
        </div>
      )}
    </div>
  );
};

export default QuizApp;
