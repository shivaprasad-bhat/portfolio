import { volunteering } from '../data/portfolioData';
import EduCard from './EduCard';

const Volunteering = () => {
  return (
    <section className="mh-experince mh-volunteering-section">
      <div className="container">
        <div className="row section-separator">
          <div className="col-sm-12 section-title">
            <h3>Volunteering</h3>
          </div>
          <div className="col-sm-12">
            <div className="edu-grid">
              {volunteering.map((vol) => (
                <EduCard
                  key={vol.role + vol.organization}
                  icon={vol.icon}
                  period={vol.period}
                  title={vol.role}
                  subtitle={vol.organization}
                  subtitleIcon={vol.orgIcon}
                  badges={vol.badges}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteering;
