import { Link } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
  const { darkMode, setDarkMode, favorites } = useGlobal();

  return (
    <nav className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center sticky top-0 z-50 bg-inherit">
      <Link to="/" className="text-2xl font-bold text-blue-600">MovieFlux</Link>
      <div className="flex items-center gap-6">
        <Link to="/favorites" className="hover:text-blue-500">
          Favorites ({favorites.length})
        </Link>
        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full bg-slate-200 dark:bg-slate-700">
          {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;