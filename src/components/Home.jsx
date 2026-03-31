import { personalInfo } from '../data/portfolioData';

const Home = () => {
  return (
    <section className="mh-home image-bg home-2-img" id="mh-home">
      <div className="img-foverlay img-color-overlay">
        <div className="container">
          <div className="row section-separator xs-column-reverse vertical-middle-content home-padding">
            <div className="col-sm-6">
              <div className="mh-header-info">
                <div className="mh-promo"></div>
                <h2>{personalInfo.name}</h2>
                <h4>{personalInfo.title}</h4>
                <ul>
                  <li>
                    <i className="fa fa-envelope"></i>
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  </li>
                  <li>
                    <i className="fa fa-phone"></i>
                    <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}>{personalInfo.phone}</a>
                  </li>
                  <li>
                    <i className="fa fa-map-marker"></i>
                    <address>{personalInfo.location}</address>
                  </li>
                </ul>
                <ul className="social-icon">
                  {personalInfo.socialLinks.map((social) => (
                    <li key={social.icon}>
                      <a href={social.url} target="_blank" rel="noopener noreferrer">
                        <i className={`fa ${social.icon}`}></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="hero-img">
                <div className="img-border">
                  <img src={personalInfo.heroImage} alt="Shivaprasad Bhat" className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
