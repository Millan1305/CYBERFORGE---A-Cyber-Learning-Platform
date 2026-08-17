import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ FIXED
import Terminal from "../components/Terminal";
import Chatbot from "./Chatbot";
import "../styles/main.css";

function MainPage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const navigate = useNavigate(); // ✅ FIXED

  // Scroll to learning section
  const scrollToLearning = () => {
    document.getElementById("learning")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // 🔥 Weekly Streak Logic
  useEffect(() => {
    const fireContainer = document.getElementById("fireStreak");
    const today = new Date();
    const todayStr = today.toDateString();

    function getWeekNumber(d) {
      d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }

    const currentWeek = getWeekNumber(today);
    let savedWeek = localStorage.getItem("streakWeek");
    let lastVisit = localStorage.getItem("lastVisit");
    let streak = parseInt(localStorage.getItem("weeklyStreak")) || 0;

    if (savedWeek != currentWeek) {
      streak = 0;
      localStorage.setItem("streakWeek", currentWeek);
    }

    if (lastVisit !== todayStr) {
      streak++;
      localStorage.setItem("lastVisit", todayStr);
      localStorage.setItem("weeklyStreak", streak);
    }

    streak = Math.min(streak, 7);
    if (fireContainer) {
      fireContainer.innerText = "🔥".repeat(streak);
    }
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to Cyberforge</h1>
        <p>Hack. Defend. Learn. Master the art of Cybersecurity 🚀</p>

        <button className="start-learning-btn" onClick={scrollToLearning}>
          Start Learning
        </button>

        <section className="about">
          <p>
            Cyberforge is your personal Cybersecurity learning hub where you can
            explore Red Teaming, Blue Teaming, OS Fundamentals, Attacks,
            Defence Strategies, and more.
          </p>
        </section>

        {/* Features */}
        <section className="features">
          <div className="feature-card">
            <h3>📘 Learn Step-by-Step</h3>
            <p>Structured topics for beginners to advanced learners.</p>
          </div>
          <div className="feature-card">
            <h3>💻 Practical Labs</h3>
            <p>Practice in real-time using our integrated terminal.</p>
          </div>
          <div className="feature-card">
            <h3>🛡 Real Cyber Attacks</h3>
            <p>Understand real-world cyberattacks and defence.</p>
          </div>
        </section>
      </section>

      {/* Learning Section */}
      <section id="learning" className="learning-section">
        <div className="learning-container">

          <Link to="/os" className="path-card">
            <div className="path-icon">💻</div>
            <div className="path-text">
              <h3>Operating System</h3>
              <p>Learn Linux, Windows architecture and system basics.</p>
            </div>
          </Link>

          <Link to="/red" className="path-card">
            <div className="path-icon red">🔴</div>
            <div className="path-text">
              <h3>Red Team</h3>
              <p>Learn offensive security and penetration testing.</p>
            </div>
          </Link>

          <Link to="/blue" className="path-card">
            <div className="path-icon blue">🔵</div>
            <div className="path-text">
              <h3>Blue Team</h3>
              <p>Defend networks and detect cyber attacks.</p>
            </div>
          </Link>

          <Link to="/purple" className="path-card">
            <div className="path-icon purple">🟣</div>
            <div className="path-text">
              <h3>Purple Team</h3>
              <p>Combine attack and defense strategies.</p>
            </div>
          </Link>

          <Link to="/attack" className="path-card">
            <div className="path-icon">⚔️</div>
            <div className="path-text">
              <h3>Cyber Attacks</h3>
              <p>Understand real-world attack techniques.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* ✅ FIXED FLOATING BUTTONS */}
      <div className="floating-btn-container">

        {/* Terminal */}
        {!chatOpen && (
          <button
            id="terminal-btn"
            className="floating-btn"
            onClick={() => setTerminalOpen(true)}
          >
            <img
              src="../src/assets/terminal.png"
              alt="Terminal"
              className="terminal-icon"
            />
          </button>
        )}

        {/* Chatbot */}
        <button
          id="chatbot-btn"
          className="floating-btn"
          onClick={() => setChatOpen(!chatOpen)}
        >
          <img
            src="../src/assets/chatbot2.png"
            alt="Chatbot"
            className="Chatbot-icon"
          />
        </button>

        {/* Profile */}
        <button
          id="profile-btn"
          className="floating-btn"
          onClick={() => navigate("/dashboard")}
        >
          <img
            src="../src/assets/profile.png"
            alt="Profile"
            className="user-icon"
          />
        </button>

      </div>

      {/* Components */}
      {terminalOpen && (
        <Terminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      )}

      {chatOpen && <Chatbot />}
    </>
  );
}

export default MainPage;