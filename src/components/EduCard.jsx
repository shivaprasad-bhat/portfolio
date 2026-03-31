const EduCard = ({ icon, period, title, subtitle, subtitleIcon, badges }) => {
  return (
    <div className="edu-card">
      <div className="edu-card-accent"></div>
      <div className="edu-card-icon">
        <i className={`fa ${icon}`}></i>
      </div>
      <div className="edu-card-content">
        <div className="edu-card-date">
          <i className="fa fa-calendar-o"></i> {period}
        </div>
        <h4 className="edu-card-degree">{title}</h4>
        <span className="edu-card-school">
          <i className={`fa ${subtitleIcon}`}></i> {subtitle}
        </span>
        {badges && badges.length > 0 && (
          <div className="edu-badges">
            {badges.map((badge) => (
              <span key={badge.label} className={`edu-badge${badge.variant ? ` ${badge.variant}` : ''}`}>
                <i className={`fa ${badge.icon}`}></i> {badge.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EduCard;
