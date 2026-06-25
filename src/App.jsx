import "./App.css";
import Navbar from "./components/Navbar";
import { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState("Home");

  const renderContent = () => {
    switch (activePage) {
      case "Home":
  return (
    <div className="home-card">
      <div className="welcome-banner">
      <h1>Welcome to My Job Portal</h1>
      </div> <br />


      <p align='center'>
       Explore exciting career opportunities and take the next step in your professional journey.
      </p><br />

      
    </div>
  );
      case "Jobs":
  return (
    <div className="content-card">
      <h2 className="career-heading">
  Career Opportunities
</h2>

      <p>
        Explore a range of career opportunities designed to support
        professional growth and skill development in a dynamic work environment.
      </p>

      <ul className="job-list">
        <li>Frontend Developer – React.js</li>
        <li>Backend Developer – Node.js</li>
        <li>Full Stack Developer</li>
        <li>DevOps Engineer</li>
      </ul>

      <p>
        These roles offer opportunities to work on innovative projects,
        collaborate with cross-functional teams, and contribute to
        organizational success while advancing your career.
      </p>
    </div>
  );

      case "Profile": 
  return ( 
    <div className="Profile-Card">
      <h1>Profile</h1><br />

      <p><strong>Name:</strong> Mounica Reddy</p>

      <p>
        <strong>Experience:</strong> 4 Years
      </p>

      <p>
        <strong>Skills:</strong> Project Management, Team Coordination,
        React.js, JavaScript, Python
      </p>

      <p>
        <strong>Goal:</strong> Continuously enhance technical and leadership
        skills while contributing to successful project delivery.
      </p>
    </div>
  );
      case "Settings":
        return (
          <>
            <h1>Settings</h1><br />
            <p>Manage your account preferences here.</p>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <div className="content">
        {renderContent()}
      </div>
    </>
  );
}

export default App;