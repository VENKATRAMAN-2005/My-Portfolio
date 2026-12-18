import React from "react";
import "./Introduction.css";

function Introduction() {
  return (
    <section className="introduction" id="home">

      <div className="introduction-content">

        <h3 className="welcome-text">WELCOME TO MY PORTFOLIO</h3>

        <h1>
          Hi, I'm <span>Venkatraman S</span>
        </h1>

        <h2>Java Full Stack Developer</h2>

        <p className="introduction-description">
          I'm a B.Sc. Computer Science graduate and an aspiring
          Java Full Stack Developer passionate about building
          secure, scalable, and user-friendly web applications.
        </p>

        <p className="introduction-details">
          I have knowledge of Java, Spring Boot, React.js, Html,
          Css,JavaScript and SQL. I enjoy solving programming problems,
          exploring new technologies, and transforming ideas
          into practical applications.
        </p>

        <div className="tech-stack">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>React.js</span>
          <span>SQL</span>
        </div>

        <div className="introduction-buttons">
          <a href="/Venkatraman_Resume.pdf" download className="resume-btn">
            Download Resume
          </a>

          <a href="#projects" className="project-btn">
            View Projects
          </a>

          <a href="#contact" className="contact-btn">
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
}

export default Introduction;