import { education } from '../data/portfolioData';
import EduCard from './EduCard';

const Education = () => {
  return (
    <section className="mh-experince image-bg featured-img-one" id="mh-experience">
      <div className="img-color-overlay">
        <div className="container">
          <div className="row section-separator">
            <div className="col-sm-12 section-title">
              <h3>Education</h3>
            </div>
            <div className="col-sm-12">
              <div className="edu-grid">
                {education.map((edu) => (
                  <EduCard
                    key={edu.degree}
                    icon={edu.icon}
                    period={edu.period}
                    title={edu.degree}
                    subtitle={edu.school}
                    subtitleIcon="fa-university"
                    badges={edu.badges}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
