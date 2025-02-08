import React from "react";
import "./styles.css";

const ProgressCard = ({ topic, progress }) => {
  return (
    <div className="progress-card">
      <h4>{topic}</h4>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: ${progress}% }}></div>
      </div>
    </div>
  );
};

export default ProgressCard;