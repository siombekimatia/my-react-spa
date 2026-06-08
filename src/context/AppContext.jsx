import { createContext, useState } from 'react';

// Create the Context
export const AppContext = createContext();

// Create the Provider component
export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState({ name: 'Guest Explorer' });

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <AppContext.Provider value={{ theme, user, setUser, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
};