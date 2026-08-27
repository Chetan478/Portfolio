import { skills } from "../data/portfolioData";

function Skills(){
  return (
    <section id="skills" className="section skills-section">
      <div className="section-container">
        <div className="section-heading">
          <p>What I Work With</p>
          <h2>My Skills</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <div className="skill-icon">&lt;/&gt;</div>
              <h3>{skill}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;