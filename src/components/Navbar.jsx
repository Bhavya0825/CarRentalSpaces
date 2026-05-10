import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext.jsx';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Nearby Spaces', path: '/nearby' },
  { label: 'Add Rental Space', path: '/add-space' },
  { label: 'My Bookings', path: '/bookings' }
];

export default function Navbar() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div onClick={() => navigate('/')} className="cursor-pointer text-lg font-semibold tracking-tight text-sky-400">
          Car Rental Spaces
        </div>
        <nav className="hidden items-center space-x-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `transition-colors duration-200 ${isActive ? 'text-sky-300' : 'text-slate-300 hover:text-slate-100'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="inline-flex items-center rounded-full border border-slate-800/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 transition hover:border-sky-500 hover:text-sky-200"
          >
            {darkMode ? 'Light' : 'Dark'} Mode
          </button>
          <button
            className="inline-flex items-center rounded-full border border-slate-800/80 bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/10 transition hover:bg-sky-400"
            onClick={() => navigate('/nearby')}
          >
            Find Spaces
          </button>
        </div>
      </div>
    </header>
  );
}
