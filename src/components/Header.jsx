import { useState, useEffect, useCallback } from 'react';
import { navLinks } from '../data/portfolioData';
import { useScrollSpy } from '../hooks/useScrollSpy';

const sectionIds = navLinks.map((l) => l.id);

const Header = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds, 80);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const scrollTo = useCallback(
    (e, id) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeMobile();
    },
    [closeMobile]
  );

  return (
    <>
      <header
        className={`black-bg mh-header mh-fixed-nav nav-scroll mh-xs-mobile-nav${scrolled ? ' nav-strict' : ''}`}
        id="mh-header"
      >
        <div className="container">
          <div className="row">
            <nav className="navbar navbar-expand-lg mh-nav nav-btn">
              <a className="navbar-brand" href="#">
                {' '}
              </a>
              <div className="navbar-collapse desktop-nav" id="navbarSupportedContent">
                <ul className="navbar-nav mr-0 ml-auto">
                  {navLinks.map((link) => (
                    <li key={link.id} className={`nav-item${activeId === link.id ? ' active' : ''}`}>
                      <a className="nav-link" href={`#${link.id}`} onClick={(e) => scrollTo(e, link.id)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li className="nav-item nav-theme-toggle">
                    <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle light/dark theme">
                      <i className="fa fa-sun-o theme-icon-light"></i>
                      <i className="fa fa-moon-o theme-icon-dark"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <div className={`mobile-overlay${mobileOpen ? ' active' : ''}`} onClick={closeMobile}></div>

      <button
        className={`mobile-only-toggler${mobileOpen ? ' active' : ''}`}
        type="button"
        aria-label="Toggle navigation"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span className="icon"></span>
      </button>

      <div className={`mobile-nav-panel${mobileOpen ? ' active' : ''}`} id="mobileNavPanel">
        <ul className="mobile-nav-list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={(e) => scrollTo(e, link.id)}>
                {link.label}
              </a>
            </li>
          ))}
          <li className="mobile-theme-toggle">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle light/dark theme">
              <i className="fa fa-sun-o theme-icon-light"></i>
              <i className="fa fa-moon-o theme-icon-dark"></i>
              <span>Toggle Theme</span>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
