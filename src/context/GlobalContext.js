import React, { createContext, useState, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [favorites, setFavorites] = useLocalStorage('movie-favs', []);
  const [darkMode, setDarkMode] = useState(true);

  const toggleFavorite = (movie) => {
    setFavorites(prev => 
      prev.find(m => m.imdbID === movie.imdbID) 
        ? prev.filter(m => m.imdbID !== movie.imdbID) 
        : [...prev, movie]
    );
  };

  return (
    <GlobalContext.Provider value={{ favorites, toggleFavorite, darkMode, setDarkMode }}>
      <div className={darkMode ? 'dark' : ''}>
        <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
          {children}
        </div>
      </div>
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);