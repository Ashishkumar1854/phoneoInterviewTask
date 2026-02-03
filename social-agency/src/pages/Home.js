import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to Social Agency Phoneo</h1>
        <p>Your one-stop solution for all social media management needs</p>
        <button className="cta-button">Get Started</button>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3> Social Media Management</h3>
          <p>Manage all your social media accounts from one dashboard</p>
        </div>
        <div className="feature-card">
          <h3> Analytics & Insights</h3>
          <p>Get detailed insights into your social media performance</p>
        </div>
        <div className="feature-card">
          <h3> Community Engagement</h3>
          <p>Engage with your audience and build lasting relationships</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
