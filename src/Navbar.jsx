import React from "react";
import "./Navbar.css";

function Navbar(){
    return(
    <nav className="navbar">
    <div className="logo">
        VENKATRAMAN<span>.S</span>
    </div>
<nav className="nav-links">
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#education">Education</a>
  <a href="#certifications">Certifications</a>
  <a href="#contact">Contact</a>
</nav>



<a href="#contact" className="hire-btn">Hire Me</a> 
    </nav>
    );
}
    export default Navbar;