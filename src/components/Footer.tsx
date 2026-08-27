function Footer(){
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h3>
            Chetan<span>.</span>
          </h3>
          <p>Building. Learning. Improving.</p>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/Chetan478"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="#home">Back to top ↑</a>
        </div>
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} Chetan Wagh. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;