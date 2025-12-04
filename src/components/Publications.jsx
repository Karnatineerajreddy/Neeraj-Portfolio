import "./Publications.css";

export default function Publications() {
  const pubs = [
    {
      title: "WhatsApp Chatbot for Career Guidance",
      journal: "International Research Journal of Engineering and Technology (IRJET)",
      date: "Oct 2022",
      authors: "V. M. Nithisha Reddy, S. Manaswini Reddy, A. Yadhu Vamshi, K. Neeraj Reddy, B. Dhanunjay, Dr. S. Venu Gopal",
      desc: "Developed a career-guidance WhatsApp chatbot using Flask, Twilio, and Ngrok, delivering automated roadmaps and skill paths for 50+ careers.",
      link: "https://www.irjet.net/archives/V9/i10/IRJET-V9I1047.pdf"
    },
    {
      title: "Network Intrusion Detection Using Machine Learning Models",
      journal: "Engineering & Technology Research Journal",
      date: "2022",
      authors: "K. Neeraj Reddy, Team",
      desc: "Research on building ML-powered IDS using NSL-KDD dataset with SVM, Random Forest, and ANN for high-accuracy cyber-attack detection.",
      link: "https://www.irjet.net/archives/V11/i4/IRJET-V11I4104.pdf"
    }
  ];

  return (
    <section id="publications" className="pub-section">
      <div className="container">

        <h2 className="pub-title">Publications</h2>

        <div className="pub-grid">
          {pubs.map((p, i) => (
            <div className="pub-card" key={i}>
              
              <h3 className="pub-name">{p.title}</h3>
              <p className="pub-journal">{p.journal}</p>
              <p className="pub-date">📅 {p.date}</p>
              
              <p className="pub-authors"><strong>Authors:</strong> {p.authors}</p>
              
              <p className="pub-desc">{p.desc}</p>

              <a href={p.link} className="pub-btn" target="_blank">
                View Publication
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
