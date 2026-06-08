import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

function About() {
  const { theme, toggleTheme } = useContext(AppContext);

  return (
    <div style={{ padding: '20px' }}>
      <h2>About Page</h2>
      <p>This app uses React Router for instant transitions without reloading the browser.</p>
      <div style={{ marginTop: '20px' }}>
        <p>Current Global Theme: <strong>{theme}</strong></p>
        <button onClick={toggleTheme} style={{ padding: '8px 12px', cursor: 'pointer' }}>
          Toggle Theme
        </button>
      </div>
    </div>
  );
}

export default About;