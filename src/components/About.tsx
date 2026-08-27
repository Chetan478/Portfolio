function About(){
  return (
    <section id="about" className="section">
      <div className="section-container">
        <div className="section-heading">
          <p>Get To Know Me</p>
          <h2>About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h3>Building, learning and improving.</h3>

            <p>
              I am a Computer Engineering student with a strong interest in
              web development and software engineering. I enjoy turning ideas
              into functional and user-friendly applications.
            </p>

            <p>
              My development journey has given me experience with technologies
              such as C, C++, HTML, CSS, JavaScript, React, TypeScript, MySQL
              and Firebase.
            </p>

            <p>
              I am always interested in learning new technologies, working on
              practical projects and improving my problem-solving skills.
            </p>

            <a href="#contact" className="text-link">
              Let's work together →
            </a>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <h3>12+</h3>
              <p>Technologies</p>
            </div>

            <div className="stat-card">
              <h3>4+</h3>
              <p>Projects</p>
            </div>

            <div className="stat-card">
              <h3>∞</h3>
              <p>Things to Learn</p>
            </div>

            <div className="stat-card">
              <h3>100%</h3>
              <p>Curiosity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;