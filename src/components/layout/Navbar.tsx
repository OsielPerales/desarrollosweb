import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogIn, Menu, X } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Inicio' },
  { path: '/soluciones', label: 'Soluciones' },
  { path: '/academia', label: 'Academia' },
  { path: '/laboratorio', label: 'Laboratorio' },
  { path: '/reporte-ia-2025', label: 'Reporte IA' },
  { path: '/nosotros', label: 'Nosotros' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState({ locationKey: location.key, open: false });

  // Reset the disclosure before rendering a different history entry.
  if (menu.locationKey !== location.key) {
    setMenu({ locationKey: location.key, open: false });
  }
  const isMobileMenuOpen = menu.locationKey === location.key && menu.open;
  const setIsMobileMenuOpen = (open: boolean) => setMenu({ locationKey: location.key, open });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: '#fff',
        borderBottom: isScrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        transition: 'border-color 240ms cubic-bezier(0.2,0.6,0.2,1), box-shadow 240ms cubic-bezier(0.2,0.6,0.2,1)',
        boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none',
      }}
    >
      <nav
        className="container-inner"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 'var(--de-header-height)' }}
      >
        {/* Wordmark */}
        <Link
          to="/"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Desarrollos Elaborados, inicio"
          style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
        >
          <img
              src="/logo.webp" width={800} height={258}
            alt="Desarrollos Elaborados"
            className="navbar-logo"
          />
        </Link>

        {/* Desktop nav links */}
        <div className="hidden xl:flex items-center" style={{ gap: 28 }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive(link.path) ? 'var(--accent-color)' : 'var(--fg-1)',
                textDecoration: 'none',
                transition: 'color 200ms',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (!isActive(link.path)) e.currentTarget.style.color = 'var(--accent-color)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isActive(link.path) ? 'var(--accent-color)' : 'var(--fg-1)';
              }}
            >
              {link.label}
              {isActive(link.path) && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    width: '100%',
                    height: 2,
                    background: 'var(--accent-color)',
                    borderRadius: 100,
                  }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden xl:flex items-center" style={{ gap: 12 }}>
          <a
            href="https://iaprende-1415d.web.app/login"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: '0.875rem',
              fontWeight: 500,
              color: 'var(--fg-2)',
              textDecoration: 'none',
              transition: 'color 200ms',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-color)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fg-2)')}
          >
            <LogIn style={{ width: 15, height: 15 }} />
            Acceder a iAprende
          </a>
          <Link to="/contacto" className="btn-primary" style={{ fontSize: '0.875rem', padding: '9px 18px' }}>
            Iniciar diagnóstico
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          ref={toggleRef}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="xl:hidden flex"
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: 8,
            border: '1px solid var(--border-color)',
            background: 'transparent',
            cursor: 'pointer',
            color: 'var(--fg-1)',
          }}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`xl:hidden grid mobile-navigation ${isMobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
      >
        <div className="container-inner mobile-navigation-inner flex flex-col">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: '1rem',
                fontWeight: 500,
                color: isActive(link.path) ? 'var(--accent-color)' : 'var(--fg-1)',
                textDecoration: 'none',
                padding: '10px 0',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://iaprende-1415d.web.app/login"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              marginTop: 12,
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: '0.9375rem',
              fontWeight: 500,
              color: 'var(--fg-2)',
              textDecoration: 'none',
              padding: '10px 0',
            }}
          >
            <LogIn size={16} />
            Acceder a iAprende
          </a>
          <Link
            to="/contacto"
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-primary"
            style={{ marginTop: 8, textAlign: 'center', justifyContent: 'center' }}
          >
            Iniciar diagnóstico
          </Link>
        </div>
      </div>
    </header>
  );
}
