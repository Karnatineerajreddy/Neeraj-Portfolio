import "./Certifications.css";

export default function Certifications() {
  const certs = [
    {
      icon: "☁️",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "Jul 2025",
      link: "https://www.credly.com/badges/dcb0540e-6af8-4f4b-b247-ff929136967e",
    },
    {
      icon: "💻",
      title: "Full-Stack Web Development",
      issuer: "Udemy",
      date: "Aug 2025",
      link: "https://www.udemy.com/certificate/UC-1fb0c7ba-4a00-4aad-bb0e-3fc1e1e263b3/",
    },
    {
      icon: "📜",
      title: "Programming with JavaScript",
      issuer: "Coursera",
      date: "Sep 2025",
      link: "https://www.coursera.org/account/accomplishments/verify/4T9A316RTEDM",
    },
    {
      icon: "⚛️",
      title: "React Frontend Development",
      issuer: "Coursera",
      date: "Oct 2025",
      link: "https://www.coursera.org/account/accomplishments/verify/RO18UV1BVAL7",
    },
  ];

  return (
    <section id="certifications" className="cert-section">
      <div className="container">

        <h2 className="cert-title">Certifications</h2>

        <div className="cert-grid">
          {certs.map((c, i) => (
            <div className="cert-square" key={i}>
              
              <div className="cert-square-icon">{c.icon}</div>

              <h3 className="cert-square-title">{c.title}</h3>

              <p className="cert-square-issuer">{c.issuer}</p>
              <p className="cert-square-date">{c.date}</p>

              <a href={c.link} target="_blank" className="cert-square-btn">
                View Certificate
              </a>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
