import "./Projects.css";

export default function Projects() {
  const projects = [
    {
      icon: "🛡️",
      title: "Network Intrusion Detection System (NIDS)",
      desc: "Developed a machine-learning-based NIDS using Random Forest, SVM, and XGBoost to detect network anomalies with high accuracy using NSL-KDD datasets.",
      tech: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
      github: "https://github.com/Karnatineerajreddy/Network-Intrusion-Detection-System-using-Machine-Learning-Techniques"
    },
    {
      icon: "🤖",
      title: "WhatsApp AI Chatbot",
      desc: "Built an intelligent WhatsApp chatbot using Python, Flask, and Twilio API, enabling automated responses, NLP-based intent detection, and seamless real-time interaction.",
      tech: ["Python", "Flask", "Twilio API", "NLP"],
      github: "https://github.com/Karnatineerajreddy/WHATSAPP-CHATBOT-FOR-CAREER-GUIDANCE"
    },
    {
      icon: "📝",
      title: "Resume Builder AI",
      desc: "Engineered an AI-powered resume generator using React, Node.js, and OpenAI API that creates ATS-optimized resumes and exports professional PDFs instantly.",
      tech: ["React", "Node.js", "OpenAI API", "Express"],
      github: "https://github.com/Karnatineerajreddy/ResumeBuilder-AI"
    },
    {
      icon: "🧠",
      title: "LeetCode Helper AI – Chrome Extension",
      desc: "Built a Chrome extension that detects the current LeetCode problem and provides structured hints using Groq LLM API, helping users solve problems faster.",
      tech: ["JavaScript", "Chrome API", "FastAPI", "Groq API"],
      github: "https://github.com/Karnatineerajreddy/LeetCode-Helper"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">

        <h2 className="projects-title">
          Featured <span className="highlight">Projects</span>
        </h2>

        <p className="projects-subtitle">
          A selection of projects showcasing experience across AI, full-stack development, automation, and intelligent systems.
        </p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div className="project-card" key={i}>
              <div className="project-icon">{p.icon}</div>

              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tech">
                {p.tech.map((t, idx) => (
                  <span className="tech-pill" key={idx}>{t}</span>
                ))}
              </div>

              <a className="project-btn" href={p.github} target="_blank">
                GitHub
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
