import "./Skills.css";

export default function Skills({ data }) {
  const categories = [
    {
      icon: "💻",
      title: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "Python", "C", "C++", "Java"],
    },
    {
      icon: "🧩",
      title: "Frontend, Backend & APIs",
      skills: ["React.js", "Node.js", "Express.js", "REST APIs", "FastAPI"],
    },
    {
      icon: "🧠",
      title: "AI & Machine Learning",
      skills: ["LLMs", "Deep Learning", "SVM", "Random Forest", "CNN", "ANN"],
    },
    {
      icon: "☁️",
      title: "Cloud & DevOps",
      skills: ["AWS", "Docker", "CI/CD Pipelines", "Kubernetes", "GitHub Actions"],
    },
    {
      icon: "📊",
      title: "Data Engineering & Visualization",
      skills: ["SQL", "MongoDB", "Tableau", "Power BI", "Pandas"],
    },
    {
      icon: "🛠️",
      title: "Core CS",
      skills: ["Data Structures", "Algorithms", "OOP", "Software Engineering"],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">

        <h2 className="skills-title">
          Technical <span className="highlight">Skills</span>
        </h2>
        <p className="skills-subtitle">
          A comprehensive toolkit spanning cloud computing, AI, data engineering, 
          full-stack development, and modern UI engineering.
        </p>

        <div className="skills-grid">
          {categories.map((cat, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{cat.icon}</div>
              <h3 className="skill-card-title">{cat.title}</h3>

              <div className="skill-pills">
                {cat.skills.map((skill, idx) => (
                  <span key={idx} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
