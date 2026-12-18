import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

function Footer() {

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/venkatraman2005/",
      icon: <FaLinkedin />
    },
    {
      name: "GitHub",
      url: "https://github.com/VENKATRAMAN-2005/",
      icon: <FaGithub />
    },
{
  name: "Gmail",
  url: "https://mail.google.com/mail/?view=cm&fs=1&to=venkatraman7996@gmail.com",
  icon: <FaEnvelope />
}
  ];

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-content">
          <h2>VENKATRAMAN S</h2>
          <p>Java Full Stack Developer</p>
          <p>Building applications and continuously learning new technologies.</p>
        </div>

        <div className="footer-socials">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.name === "Email" ? "_self" : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Venkataraman S.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;