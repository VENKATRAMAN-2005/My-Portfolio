import Navbar from "./Navbar";
import React from "react";
import Introduction from "./Introduction";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Certificate from "./Certificate";
import Contact from "./Contact";
import Footer from "./Footer";
function App(){
  return(
  <div>
      <Navbar />
      <Introduction />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certificate />
      <Contact />
      <Footer />

</div>
  );
}
export default App;