import { useState } from 'react';

const Header = () => {
  const [theme, setTheme] = useState('light');

  function handleThemeToggle() {
    setTheme(theme === 'light' ? 'dark' : 'light');
    console.log(`Theme changed to ${theme}`);
  }

  return (
    <header>
      <h1>Image Upload App</h1>
      {<button onClick={handleThemeToggle}>Toggle Theme</button>}
    </header>
  )
}

export default Header;