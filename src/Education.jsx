import React from "react";
import "./Education.css";

function Education() {

  const educationDetails = [
    {
      degree: "B.Sc. Computer Science",
      institution: "Kongu Arts and Science College(Autonomous)-Erode",
      year: "2026",
      status: "Completed"
    }
  ];

  return (
    <section className="education" id="education">
      <div className="education-container">

        <h2>Education & <span>Qualifications</span></h2>

        <p className="education-description">
          My academic background and educational journey.
        </p>

        <div className="education-grid">
          {educationDetails.map((item, index) => (
            <div className="education-card" key={index}>

              <div className="education-icon">🎓</div>

              <h3>{item.degree}</h3>

              <p>{item.institution}</p>

              <div className="education-info">
                <span>{item.year}</span>
                <span>{item.status}</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;