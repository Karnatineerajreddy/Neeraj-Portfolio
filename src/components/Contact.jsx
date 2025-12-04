import "./Contact.css";

export default function Contact({ data }) {
  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <h2 className="contact-title">
          Get In <span className="highlight">Touch</span>
        </h2>

        <p className="contact-subtitle">
          Let's discuss opportunities, collaborations, or just connect. 
          I'm always open to interesting conversations.
        </p>

        <div className="underline"></div>

        <h3 className="contact-heading">Let's Connect</h3>

        <p className="contact-text">
          I'm currently looking for new opportunities and collaborations. 
          Whether you have a project in mind or just want to say hello, 
          I'd love to hear from you.
        </p>

        <div className="contact-grid">

          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <h4 className="contact-card-title">Email</h4>
            <p className="contact-card-value">neerajreddy974@gmail.com</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon">🐙</div>
            <h4 className="contact-card-title">GitHub</h4>
            <p className="contact-card-value">
              <a href="https://github.com/karnatineerajreddy" target="_blank">
                github.com/karnatineerajreddy
              </a>
            </p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📱</div>
            <h4 className="contact-card-title">Phone</h4>
            <p className="contact-card-value">+1 936 675 0161</p>
          </div>


          <div className="contact-card">
            <div className="contact-icon">🔗</div>
            <h4 className="contact-card-title">LinkedIn</h4>
            <p className="contact-card-value">
              <a href={data.linkedin} target="_blank">Connect with me</a>
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
