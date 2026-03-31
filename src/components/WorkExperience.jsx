import { workExperience } from '../data/portfolioData';
import EduCard from './EduCard';

const WorkExperience = () => {
  return (
    <section className="mh-experince mh-work-section" id="mh-work-experience">
      <div className="container">
        <div className="row section-separator">
          <div className="col-sm-12 section-title">
            <h3>Work Experience</h3>
          </div>
          <div className="col-sm-12">
            <div className="edu-grid">
              {workExperience.map((exp) => (
                <EduCard
                  key={exp.role + exp.company}
                  icon={exp.icon}
                  period={exp.period}
                  title={exp.role}
                  subtitle={exp.company}
                  subtitleIcon={exp.companyIcon}
                  badges={exp.badges}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
