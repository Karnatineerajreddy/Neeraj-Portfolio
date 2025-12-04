import "./Footer.css";

export default function Footer({ data }) {
  return (
    <footer className="footer">
      <div className="footer-top container">

        <h2 className="footer-name">{data.name}</h2>

        <p className="footer-tags">
          Cloud | AI | Visualization | Full Stack
        </p>

        <div className="footer-icons">
          <a href={data.github} target="_blank" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>

          <a href={data.linkedin} target="_blank" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin"></i>
          </a>

          <a href={`mailto:${data.email}`} aria-label="Email">
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {data.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
