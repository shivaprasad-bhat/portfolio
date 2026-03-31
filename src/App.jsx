import { useTheme } from './hooks/useTheme';
import Loader from './components/Loader';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Education from './components/Education';
import WorkExperience from './components/WorkExperience';
import Volunteering from './components/Volunteering';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Contact from './components/Contact';

import './styles/styles.css';
import './styles/responsive.css';
import './styles/modern-theme.css';
import './styles/liquid-glass.css';
import './styles/carousel.css';

const App = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className={`dark-vertion black-bg${!isDark ? ' light-mode' : ''}`}>
      <Loader />
      <Header isDark={isDark} toggleTheme={toggleTheme} />
      <Home />
      <About />
      <Skills />
      <Services />
      <Education />
      <WorkExperience />
      <Volunteering />
      <Certificates />
      <Projects />
      <Contact />
    </div>
  );
};

export default App;
