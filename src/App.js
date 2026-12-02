import React from "react";
import "./App.css";
import studentData from "./datas/student";
import friendsData from "./datas/friends";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";

function App() {
  return (
    <div className="app-container">
      <div className="card">
        <StudentProfile student={studentData} />
        <hr className="divider" />
        <FriendList initialFriends={friendsData} />
      </div>
    </div>
  );
}

export default App;