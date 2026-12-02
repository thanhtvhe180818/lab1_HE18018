import React, { useState } from "react";

function StudentProfile({ student }) {
  const [isOnline, setIsOnline] = useState(student.isOnline);

  const toggleStatus = () => {
    setIsOnline((prevStatus) => !prevStatus);
  };

  return (
    <div className="profile-section">
      <div className="profile-header">
        <div className="avatar-wrapper">
          <img
            src={student.avatar}
            alt={student.fullName}
            className="avatar"
          />
          <span className={`avatar-badge ${isOnline ? "online" : "offline"}`}>
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>

        <div>
          <h2 className="student-name">{student.fullName}</h2>
          <p className="card-subtitle">Student Profile Card</p>
          <p className="student-id">Student ID: {student.studentId}</p>
        </div>
      </div>

      <div className="info-section">
        <h3>Information</h3>
        <p className="section-subtitle">Tran Viet Thanh (HE180818) - class BL5_FER202 subject FER202</p>
        <p>Class: {student.className}</p>
        <p>Subject: {student.subject}</p>
      </div>

      <div className="hobbies-section">
        <h3>Hobbies</h3>
        <div className="hobbies-list">
          {student.hobbies.map((hobby, index) => (
            <span key={index} className="hobby-tag">
              {hobby}
            </span>
          ))}
        </div>
      </div>

      {/* Phần Trạng thái */}
      <div className="status-section">
        <h3>Current Student Status</h3>
        <p className="status-text">
          <span className="status-label">
            {isOnline ? "Online" : "Offline"}
          </span>
          <span className="status-note">
            {" "}
            — {isOnline ? "Student is available now" : "Student is not available now"}
          </span>
        </p>
        <button onClick={toggleStatus} className="btn-toggle">
          {isOnline ? "Switch to Offline" : "Switch to Online"}
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;