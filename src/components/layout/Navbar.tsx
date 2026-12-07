import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LINKS = [
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/work', label: 'Our Work' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('goone-theme');
    if (stored) return stored === 'dark';
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark'); else root.classList.remove('dark');
    localStorage.setItem('goone-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const ThemeToggle = (
    <button onClick={() => setIsDark((p) => !p)} className="p-2 rounded-full hover:bg-muted transition-colors" aria-label="Toggle dark mode">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'sun' : 'moon'}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="inline-flex"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2" aria-label="GoOne Technologies home">
          <img src="/logo.png" alt="" className="h-8 w-auto object-contain" />
          <span className="text-xl font-extrabold tracking-tight">GoOne<span className="text-primary">.</span><span className="hidden sm:inline text-muted-foreground font-semibold text-base"> Technologies</span></span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium" aria-label="Main">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `transition-colors hover:text-primary ${isActive ? 'text-primary' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {ThemeToggle}
          <Link to="/contact" className="inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-colors hover:bg-primary/90">
            Start Your Project
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          {ThemeToggle}
          <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen} className="p-2">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden border-b bg-background overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <nav className="container flex flex-col gap-1 py-4" aria-label="Mobile">
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setIsOpen(false)} className="rounded-lg px-3 py-3 font-medium hover:bg-muted">
                  {l.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-2 rounded-xl bg-primary px-4 py-3 text-center font-semibold text-primary-foreground">
                Start Your Project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
