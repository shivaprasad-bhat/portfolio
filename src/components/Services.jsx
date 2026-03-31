import { services } from '../data/portfolioData';

const Services = () => {
  return (
    <section className="mh-service">
      <div className="container">
        <div className="row section-separator">
          <div className="col-sm-12 text-center section-title">
            <h2>What I do</h2>
          </div>
          {services.map((svc) => (
            <div className="col-sm-12 col-md-4" key={svc.title}>
              <div className="mh-service-item shadow-1 dark-bg">
                <i className={`fa ${svc.icon} ${svc.colorClass}`}></i>
                <h3>{svc.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
