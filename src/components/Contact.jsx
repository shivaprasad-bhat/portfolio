import { contactInfo } from '../data/portfolioData';

const Contact = () => {
  return (
    <footer className="mh-footer mh-footer-3">
      <div className="container-fluid">
        <div className="row section-separator">
          <div className="col-sm-12 section-title">
            <h3 id="mh-contact">Contact Me</h3>
          </div>
          <div className="map-image image-bg col-sm-12">
            <div className="container mt-30">
              <div className="row">
                <div className="col-sm-12 col-md-6 col-lg-12 mh-footer-address">
                  <div className="col-sm-12 xs-no-padding">
                    <div className="mh-address-footer-item media dark-bg shadow-1">
                      <div className="each-icon">
                        <i className="fa fa-envelope-o"></i>
                      </div>
                      <div className="each-info media-body">
                        <h4>Email</h4>
                        {contactInfo.emails.map((email) => (
                          <span key={email}>
                            <a href={`mailto:${email}`}>{email}</a>
                            <br />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-12 xs-no-padding">
                    <div className="mh-address-footer-item media dark-bg shadow-1">
                      <div className="each-icon">
                        <i className="fa fa-phone"></i>
                      </div>
                      <div className="each-info media-body">
                        <h4>Phone</h4>
                        <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
                        <br />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
