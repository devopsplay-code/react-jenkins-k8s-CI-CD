import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <div className="logo">DevOpsLanding</div>
        <nav>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact" className="btn">Get Started</a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Deploy with Confidence</h1>
        <p>Learn CI/CD pipelines and Kubernetes deployment hands-on.</p>
        <a href="#start" className="btn">Start Free</a>
      </section>

      {/* FEATURES */}
      <section id="features" className="features">
        <div className="feature-card">
          <h3>🚀 Fast Deployments</h3>
          <p>Push code and watch it go live instantly with automated pipelines.</p>
        </div>
        <div className="feature-card">
          <h3>☁️ Cloud Native</h3>
          <p>Run on modern Kubernetes clusters for scalable infrastructure.</p>
        </div>
        <div className="feature-card">
          <h3>🔒 Secure</h3>
          <p>Integrate security checks into your CI/CD flow with ease.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} DevOpsLanding. Built for learning.</p>
      </footer>
    </div>
  );
}

export default App;
