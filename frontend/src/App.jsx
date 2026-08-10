import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Produits from './pages/Produits.jsx';
import Commandes from './pages/Commandes.jsx';
import Clients from './pages/Clients.jsx';

// petites icones SVG inline (pas de dependance supplementaire a installer)
function IconBox(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 8 12 3 3 8l9 5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </svg>
  );
}

function IconUsers(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconClipboard(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
      <path d="M9 10h6M9 14h6M9 18h3" />
    </svg>
  );
}

function IconSun(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function IconMoon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function NavItem({ to, icon, label, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          isActive
            ? 'bg-white/15 text-white shadow-inner'
            : 'text-slate-300 hover:text-white hover:bg-white/10'
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}

export default function App() {
  // on regarde d'abord ce qui est sauvegarde, sinon on suit la preference systeme
  const [themeSombre, setThemeSombre] = useState(() => {
    if (typeof window === 'undefined') return false;
    const sauvegarde = localStorage.getItem('theme');
    if (sauvegarde) return sauvegarde === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const html = document.documentElement;
    if (themeSombre) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [themeSombre]);

  function basculerTheme() {
    setThemeSombre((actuel) => !actuel);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <nav className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 shadow-lg sticky top-0 z-40 border-b border-white/5">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/30">
                TM
              </div>
              <div className="leading-tight">
                <span className="block font-bold text-lg text-white tracking-tight">
                  TeleMada Shop
                </span>
                <span className="block text-[11px] text-slate-400">Ventes de telephones</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <NavItem
                to="/ventes"
                icon={<IconClipboard className="w-4 h-4" />}
                label="Ventes"
              />
              <NavItem to="/clients" icon={<IconUsers className="w-4 h-4" />} label="Clients" />
              <NavItem to="/" end icon={<IconBox className="w-4 h-4" />} label="Modeles" />

              {/* bouton pour passer du mode clair au mode sombre (et inversement) */}
              <button
                type="button"
                onClick={basculerTheme}
                aria-label={themeSombre ? 'Passer en mode clair' : 'Passer en mode sombre'}
                title={themeSombre ? 'Mode clair' : 'Mode sombre'}
                className="ml-1 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              >
                {themeSombre ? <IconSun className="w-5 h-5" /> : <IconMoon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<Produits />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/ventes" element={<Commandes />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
