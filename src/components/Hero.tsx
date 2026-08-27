function Hero(){
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-small-text">Hello, I'm</p>

          <h1>
            Chetan <span>Wagh</span>
          </h1>

          <h2>Computer Engineering Student & React Developer</h2>

          <p className="hero-description">
            I enjoy building modern, responsive web applications and
            continuously improving my skills in software development.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary-btn">
              View My Work
            </a>

            <a href="#contact" className="btn secondary-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="code-window">
            <div className="window-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <pre>
              <code>
{`const developer = {
  name: "Chetan Wagh",
  role: "React Developer",
  skills: [
    "React",
    "TypeScript",
    "C++",
    "MySQL"
  ],
  learning: true
};`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;