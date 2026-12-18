import React from "react";
import "./Certificate.css";

function Certificate() {

  const certificates = [
    {
      title: "HTML, CSS and JavaScript for Beginners",
      provider: "IBM Skills Network",
      year: "2026",
      file: "/ibm-certificate.pdf"
    },
    {
  title: "Marvel Showcase - Stackathon",
  provider: "SLA Institute",
  year: "2026",
  file: "/certificates/marvel-showcase-certificate.webp"
}
  ];

  return (
    <section className="certifications" id="certifications">

      <div className="certifications-container">

        <h2>My <span>Certifications</span></h2>

        <p className="certifications-description">
          Certificates and achievements from my learning journey.
        </p>

        <div className="certifications-grid">

          {certificates.map((certificate, index) => (

            <div className="certificate-card" key={index}>

              <div className="certificate-icon">
                🏆
              </div>

              <h3>{certificate.title}</h3>

              <p>{certificate.provider}</p>

              <span className="certificate-year">
                {certificate.year}
              </span>

              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-btn"
              >
                View Certificate
              </a>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Certificate;