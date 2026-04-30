import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleTheme } from '../store/slices/themeSlice';
import { resetAudit } from '../store/slices/auditSlice';
import { Moon, Sun, Settings, LayoutDashboard, Calculator } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui';

export function Navbar() {
  const theme = useSelector((state: RootState) => state.theme);
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Audit Wizard', path: '/audit', icon: Calculator },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[hsl(var(--background))]/95 backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background))]/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-blue-600 font-bold text-white text-xs px-2 py-1 rounded-sm tracking-wider">
            Ai
          </div>
          <span className="font-semibold text-lg hidden sm:inline-block">AI Audit Pro</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="flex items-center space-x-2 sm:space-x-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-[hsl(var(--primary))] flex items-center gap-1 ${location.pathname === link.path
                      ? 'text-[hsl(var(--foreground))]'
                      : 'text-[hsl(var(--muted-foreground))]'
                    }`}
                >
                  <Icon className="h-4 w-4 hidden sm:block" />
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center space-x-2 border-l border-[hsl(var(--border))] pl-2 sm:pl-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => dispatch(toggleTheme())}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
            <Link to="/settings">
              <Button variant="ghost" size="icon" aria-label="Open settings page">
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/audit" onClick={() => dispatch(resetAudit())}>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium ml-2 hidden sm:flex" size="sm">
                Create New Audit
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
