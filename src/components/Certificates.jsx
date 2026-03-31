import { useState, useCallback } from 'react';
import { certificates } from '../data/portfolioData';

const Certificates = () => {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? certificates.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c === certificates.length - 1 ? 0 : c + 1));
  }, []);

  const cert = certificates[current];

  return (
    <section className="mh-featured-project image-bg featured-img-one" id="mh-certificates">
      <div className="img-color-overlay">
        <div className="container">
          <div className="row section-separator">
            <div className="section-title col-sm-12">
              <h3>Certificates</h3>
            </div>
            <div className="col-sm-12">
              <div className="carousel-wrapper">
                <div className="col-sm-12 mh-featured-item">
                  <div className="row">
                    <div className="col-sm-7">
                      <div className="mh-featured-project-img shadow-2">
                        <img src={cert.image} alt={cert.title} className="img-fluid" loading="lazy" />
                      </div>
                    </div>
                    <div className="col-sm-5">
                      <div className="mh-featured-project-content">
                        <h4 className="project-category">{cert.issuer}</h4>
                        <h2>{cert.title}</h2>
                        {cert.description && <p style={{ textAlign: 'justify' }}>{cert.description}</p>}
                        {cert.credentials && <div>Credentials: {cert.credentials}</div>}
                        {cert.link && (
                          <>
                            <br />
                            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="btn btn-fill">
                              View Details
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="carousel-controls">
                  <button onClick={prev} className="carousel-btn" aria-label="Previous certificate">
                    <i className="fa fa-angle-left"></i>
                  </button>
                  <span className="carousel-counter">
                    {current + 1} / {certificates.length}
                  </span>
                  <button onClick={next} className="carousel-btn" aria-label="Next certificate">
                    <i className="fa fa-angle-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
