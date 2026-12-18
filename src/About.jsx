
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-content">

        <h2>About <span>Me</span></h2>

        <h3>Java Full Stack Developer</h3>

        <p>
          I'm Venkatraman S, a B.Sc. Computer Science graduate
          and an aspiring Java Full Stack Developer.
        </p>

        <p>
          I enjoy developing web applications and solving
          programming challenges. I have worked with Java,
          Spring Boot, React.js, Html, Css, JavaScript and SQL.
        </p>

        <p>
          I'm always interested in learning new technologies,
          improving my coding skills, and working on real-world
          software development projects.
        </p>

        <div className="about-info">
          <div>
            <strong>Education:</strong>
            <span>B.Sc. Computer Science</span>
          </div>

          <div>
            <strong>Career Goal:</strong>
            <span>Software Developer</span>
          </div>

          <div>
            <strong>Specialization:</strong>
            <span>Java Full Stack Development</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;