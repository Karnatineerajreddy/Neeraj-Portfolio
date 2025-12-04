import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Publications from "./components/Publications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";   

import { profile } from "./data/profile";

export default function App() {
  return (
    <>
      <Hero data={profile} />

      <About data={profile} />
      <Skills data={profile} />
      <Experience data={profile} />
      <Projects data={profile} />
      <Certifications data={profile} />
      <Publications data={profile} />
      <Contact data={profile} />

      <Footer data={profile} />
    </>
  );
}
