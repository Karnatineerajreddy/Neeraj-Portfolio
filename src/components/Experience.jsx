import "./Experience.css";

export default function Experience() {
  const experiences = [
    {
      title: "Software Developer",
      company: "Rejolt Edtech",
      companyUrl: "#",
      location: "Hyderabad, India",
      dates: "May 2022 – Apr 2023",
      icon: "💼",
      bullets: [
        "Optimized core frontend components using JavaScript/TypeScript, improving UI responsiveness and reducing rendering delays.",
        "Collaborated in Agile sprints and maintained clean, modular code through GitHub PR reviews and component refactoring.",
        "Resolved layout and responsiveness issues across multiple devices, enhancing overall user experience and interface stability.",
      ]
    },
    {
      title: "Web Development Intern",
      company: "Mapping Tech Labs",
      companyUrl: "#",
      location: "Hyderabad, India",
      dates: "Jan 2022 – Feb 2022",
      icon: "🧩",
      bullets: [
        "Built responsive and user-friendly web pages using HTML, CSS, and JavaScript to improve cross-device consistency.",
        "Integrated REST APIs and debugged client-side code to ensure accurate and reliable data presentation.",
        "Identified and fixed cross-browser UI issues, increasing site stability and reducing visual inconsistencies.",
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">

        <h2 className="experience-title">
          Professional <span className="highlight">Experience</span>
        </h2>
        <div className="title-underline"></div>

        <div className="experience-grid">
          {experiences.map((exp, i) => (
            <div className="experience-card" key={i}>
              <div className="exp-header">
                <div className="exp-icon">{exp.icon}</div>

                <div>
                  <h3 className="exp-role">{exp.title}</h3>
                  <a className="exp-company" href={exp.companyUrl}>
                    {exp.company}
                  </a>

                  <p className="exp-meta">
                    📍 {exp.location} &nbsp; • &nbsp; 📅 {exp.dates}
                  </p>
                </div>
              </div>

              <ul className="exp-list">
                {exp.bullets.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
