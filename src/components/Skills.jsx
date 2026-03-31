import { technicalSkills, professionalSkills } from '../data/portfolioData';

const Skills = () => {
  return (
    <section className="mh-skills" id="mh-skills">
      <div className="home-v-img">
        <div className="container">
          <div className="row section-separator">
            <div className="col-sm-12 section-title">
              <h3>Skills</h3>
            </div>

            <div className="col-sm-12">
              <div className="skills-grouped">
                {technicalSkills.map((cat) => (
                  <div className="skill-category" key={cat.category}>
                    <div className="skill-category-header">
                      <i className={`fa ${cat.icon}`}></i>
                      <h4>{cat.category}</h4>
                    </div>
                    <div className="skill-tags">
                      {cat.tags.map((tag) => (
                        <span className="skill-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-sm-12">
              <h4 className="prof-skills-title">Professional Skills</h4>
              <div className="prof-skills-grid">
                {professionalSkills.map((skill) => (
                  <div className="prof-skill-card" key={skill.title}>
                    <div className="prof-skill-icon">
                      <i className={`fa ${skill.icon}`}></i>
                    </div>
                    <h5>{skill.title}</h5>
                    <p>{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
