import React, { useEffect, useState } from "react";
import axios from "axios";

const MCQs = () => {
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    axios
      .get("http://localhost:5000/mcqs")
      .then((response) => {
        const shuffledQuestions = response.data.map((q) => ({
          ...q,
          options: shuffleArray(q.options),
        }));
        setQuestions(shuffledQuestions);
      })
      .catch((error) => console.error("Error fetching questions:", error));
  }, []);

  const shuffleArray = (array) => {
    return array.sort(() => Math.random() - 0.5);
  };

  const handleAnswerClick = (questionIndex, option) => {
    if (selectedAnswers[questionIndex]) return; // Prevent re-selection
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>MCQs</h2>
      {questions.map((q, index) => (
        <div
          key={index}
          style={{
            marginBottom: "20px",
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "10px",
          }}
        >
          <h3>{q.question}</h3>
          <div>
            {q.options.map((option, i) => {
              const isSelected = selectedAnswers[index] === option;
              const isCorrect = q.correctAnswer === option;
              return (
                <button
                  key={i}
                  onClick={() => handleAnswerClick(index, option)}
                  style={{
                    display: "block",
                    width: "100%",
                    margin: "5px 0",
                    padding: "10px",
                    backgroundColor: isSelected ? (isCorrect ? "green" : "red") : "lightgray",
                    color: isSelected ? "white" : "black",
                    border: "none",
                    borderRadius: "5px",
                    cursor: selectedAnswers[index] ? "not-allowed" : "pointer",
                    transition: "background 0.3s",
                  }}
                  disabled={!!selectedAnswers[index]}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {selectedAnswers[index] && selectedAnswers[index] !== q.correctAnswer && (
            <p style={{ color: "blue", marginTop: "5px" }}>
              Correct Answer: <strong>{q.correctAnswer}</strong>
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default MCQs;
