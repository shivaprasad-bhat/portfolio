import { useState, useCallback } from 'react';
import { projects } from '../data/portfolioData';

const Projects = () => {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? projects.length - 1 : c - 1));
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c === projects.length - 1 ? 0 : c + 1));
  }, []);

  const project = projects[current];

  return (
    <section className="mh-featured-project image-bg featured-img-one" id="mh-featured-project">
      <div className="img-color-overlay">
        <div className="container">
          <div className="row section-separator">
            <div className="section-title col-sm-12">
              <h3>Projects</h3>
            </div>
            <div className="col-sm-12">
              <div className="carousel-wrapper">
                <div className="col-sm-12 mh-featured-item">
                  <div className="row">
                    <div className="col-sm-7">
                      <div className="mh-featured-project-img shadow-2">
                        <img src={project.image} alt={project.title} className="img-fluid" loading="lazy" />
                      </div>
                    </div>
                    <div className="col-sm-5">
                      <div className="mh-featured-project-content">
                        <h4 className="project-category">{project.category}</h4>
                        <h2>{project.title}</h2>
                        <span>{project.subtitle}</span>
                        <p style={{ textAlign: 'justify' }}>{project.description}</p>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-fill"
                        >
                          View Details
                        </a>
                        {project.code && (
                          <a
                            href={project.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-fill"
                            style={{ marginLeft: '10px' }}
                          >
                            View Code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="carousel-controls">
                  <button onClick={prev} className="carousel-btn" aria-label="Previous project">
                    <i className="fa fa-angle-left"></i>
                  </button>
                  <span className="carousel-counter">
                    {current + 1} / {projects.length}
                  </span>
                  <button onClick={next} className="carousel-btn" aria-label="Next project">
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

export default Projects;
