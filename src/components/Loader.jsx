import { useEffect, useState } from 'react';

const Loader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="section-loader" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s' }}>
      <div className="loader">
        <div></div>
        <div></div>
      </div>
    </div>
  );
};

export default Loader;
