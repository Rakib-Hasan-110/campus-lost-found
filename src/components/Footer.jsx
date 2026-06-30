import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand-col">
          <a className="footer__brand" href="#home">
            <span aria-hidden="true">🔖</span> Campus Lost &amp; Found
          </a>
          <p className="footer__description">
            A student-built project for Northern University Bangladesh — SD3 Web Application
            Development.
          </p>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Quick links</h3>
          <a href="#home">Home</a>
          <a href="#report-lost">Add Item</a>
          <a href="#my-submissions">My Submissions</a>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Contact</h3>
          <a href="mailto:support@campuslostfound.edu">support@campuslostfound.edu</a>
          <span className="footer__static">Northern University Bangladesh</span>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© 2026 Campus Lost &amp; Found. Built for SD3 coursework.</span>
        <span>Made with care for a more connected campus.</span>
      </div>
    </footer>
  );
}
