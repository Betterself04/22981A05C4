
import React, { useEffect } from 'react';
import { logAction } from './utils/logger';

function App() {
  useEffect(() => {
    // Logging from the very first function
    logAction('APP_LOADED', { page: 'App.js' });
  }, []);

  const handleClick = () => {
    logAction('BUTTON_CLICKED', { button: 'Test Button' });
    alert('Button clicked!');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Frontend Test - Logging Integrated</h1>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default App;
