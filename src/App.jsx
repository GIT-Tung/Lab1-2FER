import { useState } from 'react';
import './App.css';
import Orchids from './Orchids';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark-theme' : 'light-theme'}>
      <header style={{width: '100%', padding: '16px 0', textAlign: 'center', position: 'sticky', top: 0, zIndex: 10, background: 'inherit'}}>
        <button onClick={() => setDarkMode(!darkMode)} style={{padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold'}}>
          {darkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
        </button>
      </header>
      <Orchids />
    </div>
  );
}
export default App
