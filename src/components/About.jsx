import "./About.css";

export default function About({ data }) {
  return (
    <section id="about" className="about-section">
      
      <div className="container">
        <div className="about-wrapper">

          <div className="about-left">
            <div className="about-text">
              <h2 className="about-title">About Me</h2>
              <p className="about-description">{data.about}</p>
            </div>

            <h3 className="edu-title">Education & Achievements</h3>

            <div className="edu-cards">

              <div className="edu-card">
                <div className="edu-icon">🎓</div>
                <h4 className="edu-degree">Master's in Computer Science</h4>
                <p className="edu-school">George Mason University</p>
                <div className="edu-gpa">
                  <span className="gpa-number">3.78</span><span className="gpa-total">/4.0</span>
                </div>
                <p className="gpa-label">GPA</p>
              </div>

              <div className="edu-card">
                <div className="edu-icon">🎓</div>
                <h4 className="edu-degree">B.Tech in Computer Science</h4>
                <p className="edu-school">Vardhaman College of Engineering</p>
                <div className="edu-gpa">
                  <span className="gpa-number">8.31</span><span className="gpa-total">/10</span>
                </div>
                <p className="gpa-label">CGPA</p>
              </div>

              <div className="edu-card">
                <div className="edu-icon">🏅</div>
                <h4 className="edu-degree">AWS Cloud Practitioner</h4>
                <p className="edu-school">Amazon Web Services</p>
                <div className="edu-gpa">
                  <span className="gpa-number">Certified</span>
                </div>
                <p className="gpa-label">Certification</p>
              </div>

            </div>
          </div>

          <div className="about-photo-wrapper">
            <img
              src="/neeraj.jpg"
              alt="Profile"
              className="about-photo"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
