import React, { useEffect, useState } from "react";
import "./Hero.css";

function useTyping(text, speed = 50) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    let i = 0;
    setOutput("");

    const id = setInterval(() => {
      i++;
      setOutput(text.slice(0, i));

      if (i >= text.length) clearInterval(id);
    }, speed);

    return () => clearInterval(id);
  }, [text, speed]);

  return output;
}


export default function Hero({ data }) {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const typed = useTyping(
    "Transforming real-world challenges into scalable, intelligent applications.",
    40
  );

  return (
    <section className="hero-wrapper">

      <div className="hero-blob one"></div>
      <div className="hero-blob two"></div>
      <div className="hero-blob three"></div>

      <nav className={`hero-nav ${scrolled ? "nav-scrolled" : ""}`}>
  <div className="brand">{data.name.split(" ")[0]}</div>

  <div className="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>

    <a 
      href={data.github} 
      target="_blank" 
      rel="noopener noreferrer"
      className="icon-link"
    >
      <img 
        src="/github.svg" 
        alt="GitHub" 
        className="nav-icon" 
      />
    </a>

    <a 
      href={data.leetcode} 
      target="_blank" 
      rel="noopener noreferrer"
      className="icon-link"
    >
      <img 
        src="/leetcode.svg" 
        alt="LeetCode" 
        className="nav-icon leetcode-icon" 
      />
    </a>
  </div>
</nav>


      <div className="hero-content container">
        <h1 className="hero-title">
          <span className="color">{data.name.split(" ")[0]}</span>
          <br />
          {data.name.split(" ").slice(1).join(" ")}
        </h1>

        {data.title && (
          <p className="hero-subtitle">{data.title}</p>
        )}

        <div className="hero-pills">
          <span className="pill">Cloud</span>
          <span className="pill">AI</span>
          <span className="pill">Visualization</span>
          <span className="pill">Full Stack</span>
        </div>

        <div className="hero-cta">
          <a className="btn-primary" href="/NeerajReddyKarnati_SWE.pdf">
            Resume
          </a>
          <a className="btn-outline" href={data.linkedin}>LinkedIn</a>
        </div>

        <div className="hero-typing">
         {typed || ""} <span className="typing-cursor">|</span>
        </div>
      </div>
    </section>
  );
}
