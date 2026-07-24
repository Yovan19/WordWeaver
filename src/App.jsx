import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import WordWeaver from './components/WordWeaver';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <div className="app" data-theme={theme}>
      <Navbar
        theme={theme}
        onThemeChange={() => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))}
      />
      <main className="app__content">
        <WordWeaver />
      </main>
    </div>
  );
}

export default App;
