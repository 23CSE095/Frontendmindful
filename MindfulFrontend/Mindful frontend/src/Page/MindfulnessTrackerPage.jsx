import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const MindfulnessTrackerPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/home");
  };

  return (
    <div style={{ backgroundColor: "#e9fbe5", minHeight: "100vh", paddingTop: "40px", paddingBottom: "40px" }}>
      <div className="container">
        <div className="row g-4">
          {/* Header Card */}
          <div className="col-md-12">
            <div className="card shadow-sm bg-success text-white text-center">
              <div className="card-body">
                <h1 className="card-title display-5 fw-bold">🌿 Mindful Tracker</h1>
                <p className="card-text">
                  Cultivate daily mindfulness by tracking your mental well-being practices.
                </p>
              </div>
            </div>
          </div>

          {/* What to Track Card */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm bg-light">
              <div className="card-body">
                <h5 className="card-title">🧭 What Can You Track?</h5>
                <p className="card-text">
                  This tracker helps you monitor activities that enhance your peace and clarity:
                </p>
                <ul>
                  <li>🌿 Meditation</li>
                  <li>📓 Journaling</li>
                  <li>🌬️ Deep Breathing</li>
                  <li>🧘 Movement/Yoga</li>
                  <li>💡 Reflections</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Why Mindfulness Card */}
          <div className="col-md-6">
            <div className="card h-100 shadow-sm bg-light">
              <div className="card-body">
                <h5 className="card-title">💡 Why Practice Mindfulness?</h5>
                <p className="card-text">
                  Practicing mindfulness improves focus, reduces stress, and brings joy to everyday life. It helps you stay grounded and centered no matter what life throws at you.
                </p>
              </div>
            </div>
          </div>

          {/* Quote Card */}
          <div className="col-md-12">
            <div className="card shadow-sm bg-white text-center">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p>“The present moment is the only time over which we have dominion.”</p>
                  <footer className="blockquote-footer mt-2">Thích Nhất Hạnh</footer>
                </blockquote>
              </div>
            </div>
          </div>

          {/* Get Started Button */}
          <div className="col-md-12 text-center mt-3">
            <button className="btn btn-success btn-lg" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindfulnessTrackerPage;
