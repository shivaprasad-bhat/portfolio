import { personalInfo, aboutText } from '../data/portfolioData';

const About = () => {
  return (
    <section className="mh-about">
      <div className="container">
        <div className="row section-separator" id="mh-about">
          <div className="col-sm-12 col-md-6">
            <div className="mh-about-img shadow-2">
              <img src={personalInfo.aboutImage} alt="About me" className="img-fluid" loading="lazy" />
            </div>
          </div>
          <div className="col-sm-12 col-md-6">
            <div className="mh-about-inner">
              <h2>About Me</h2>
              {aboutText.map((text, i) => (
                <p key={i} style={{ textAlign: 'justify' }} dangerouslySetInnerHTML={{ __html: text }} />
              ))}
              <a
                href={personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-fill"
              >
                Download CV <i className="fa fa-download"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
