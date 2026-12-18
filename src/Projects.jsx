import React from "react";
import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "Marvel Comics Website",
      description:
        "Developed a Marvel Comics website with an interactive user interface using modern frontend technologies.",
      technologies: ["HTML", "CSS", "JavaScript"],
      team: "2 Members",
      status: "Completed"
    },
    {
      title: "IoT-Based Tree Monitoring and Fall Detection System",
      description:
        "Developed an IoT-based remote monitoring system designed to monitor tree conditions and detect falling incidents.",
      technologies: ["IoT", "NodeMCU", "Blynk"],
      team: "Academic Project",
      status: "Completed"
    }
  ];

  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <h2>My <span>Projects</span></h2>

        <p className="projects-description">
          Some of the projects I have developed and worked on.
        </p>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-info">
                <span>{project.team}</span>
                <span>{project.status}</span>
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;