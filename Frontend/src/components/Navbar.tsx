import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleTheme } from '../store/slices/themeSlice';
import { resetAudit } from '../store/slices/auditSlice';
import { Moon, Sun, Settings, LayoutDashboard, Calculator, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui';

export function Navbar() {
  const theme = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Audit Wizard', path: '/audit', icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[hsl(var(--background))]/95 backdrop-blur">
      <div className="container mx-auto flex items-center h-14 px-4 sm:px-6">

        {/* Left: Logo */}
        <div className="flex items-center gap-3 min-w-0">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="bg-blue-600 text-white font-bold px-2 py-1 rounded-sm text-xs">Ai</div>
            <span className="font-semibold text-lg hidden sm:inline">AI Audit Pro</span>
          </Link>
        </div>

        {/* Center: nav links (desktop) */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-6 px-4">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 text-sm font-medium whitespace-nowrap transition-colors ${active ? 'text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))]'}`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: actions */}
        <div className="ml-auto flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-md hover:bg-[hsl(var(--accent))]"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <Link to="/settings" className="p-2 rounded-md hover:bg-[hsl(var(--accent))]">
            <Settings className="w-5 h-5" />
          </Link>

          {/* CTA: pill on md+, compact on small screens */}
          <Link to="/audit" onClick={() => dispatch(resetAudit())} className="ml-2">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2 h-9 px-3 sm:px-4">
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Create New Audit</span>
            </Button>
          </Link>

          {/* Mobile menu toggle */}
          <button className="md:hidden p-2 ml-2 rounded-md" onClick={() => setOpen(!open)} aria-label="Open menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t bg-[hsl(var(--card))] dark:bg-slate-800">
          <div className="container mx-auto p-3">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setOpen(false)} className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-[hsl(var(--accent))]">
                  <link.icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              ))}
              <Link to="/audit" onClick={() => { setOpen(false); dispatch(resetAudit()); }}>
                <Button className="w-full bg-blue-600 text-white mt-2">Create New Audit</Button>
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
