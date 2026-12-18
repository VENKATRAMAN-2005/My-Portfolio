import React from "react";
import "./Skills.css";

function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript", "HTML", "CSS"]
    },
    {
      title: "Frameworks",
      skills: ["Spring Boot", "React.js", "Microservices"]
    },
    {
      title: "Databases",
      skills: ["MySQL", "SQL"]
    },
    {
      title: "Development Tools",
      skills: ["Eclipse IDE", "IntelliJ IDEA", "VS Code", "Git", "GitHub"]
    }
  ];

  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <h2>Technical <span>Skills</span></h2>

        <p className="skills-description">
          Technologies and tools I use for software development.
        </p>

        <div className="skills-categories">

          {skillCategories.map((category, index) => (
            <div className="skills-category" key={index}>

              <h3>{category.title}</h3>

              <div className="skills-grid">

                {category.skills.map((skill) => (
                  <div className="skill-card" key={skill}>
                    {skill}
                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;