import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">Elyab Ville</h2>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Hi, I'm Elyab Ville</h1>
        <p>Trying this app | My project</p>
        <a
          href="https://yourappwebversion.com"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-button"
        >
          Open My Calculator App
        </a>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <h2>My Projects</h2>
        <div className="project-cards">
          <div className="project-card">
            <h3>iOS-Style Calculator</h3>
            <p>A simple, clean calculator app built with React Native and Expo.</p>
            <a
              href="https://yourappwebversion.com"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View App
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Me</h2>
        <p>
          I’m Elyab Ville, I love going to the gym every day, and I love music.
        </p>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Contact Me</h2>
        <p>Email: <a href="mailto:Alyabchanan@gmail.com">Alyabchanan@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">github.com/yourusername</a></p>
      </section>

      <footer className="footer">
        &copy; 2026 Elyab Ville
      </footer>
    </div>
  );
}

export default App;
