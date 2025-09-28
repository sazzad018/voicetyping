import Header from '../Header';
import { useState } from 'react';

export default function HeaderExample() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleThemeToggle = () => {
    console.log('Theme toggled');
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className="p-6">
      <Header
        isDarkMode={isDarkMode}
        onThemeToggle={handleThemeToggle}
      />
    </div>
  );
}