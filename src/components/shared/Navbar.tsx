import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { navCta, primaryNavLinks, programInfo } from '../../data';
import { cx } from '../../utils/cx';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;

    const targetId = href.slice(hashIndex + 1);
    if (location.pathname === '/') {
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        window.history.replaceState(null, '', `/#${targetId}`);
      }
    } else {
      event.preventDefault();
      void navigate(`/#${targetId}`);
    }
  };

  return (
    <header className="lp-header">
      <Container className="lp-header__inner">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <BrandMark />
        </Link>

        <nav aria-label="Main navigation" className="lp-nav">
          {primaryNavLinks.map(item =>
            item.kind === 'route' ? (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cx('lp-nav__link', isActive && 'lp-nav__link--active')
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="lp-nav__link"
                onClick={event => handleAnchorClick(event, item.href)}
              >
                {item.label}
              </a>
            ),
          )}
          <Link to={navCta.href} className="lp-nav__cta">
            {navCta.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="lp-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={menuId}
            role="region"
            aria-label="Mobile navigation"
            className="lp-mobile-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
          >
            <nav aria-label="Mobile menu links">
              <ul className="lp-mobile-drawer__list">
                {primaryNavLinks.map(item => (
                  <li key={item.href}>
                    {item.kind === 'route' ? (
                      <NavLink
                        to={item.href}
                        className={({ isActive }) =>
                          cx(
                            'lp-mobile-drawer__link',
                            isActive && 'lp-mobile-drawer__link--active',
                          )
                        }
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </NavLink>
                    ) : (
                      <a
                        href={item.href}
                        className="lp-mobile-drawer__link"
                        onClick={event => handleAnchorClick(event, item.href)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lp-mobile-drawer__footer">
              <Link
                to={navCta.href}
                className="lp-nav__cta lp-mobile-drawer__cta"
                onClick={() => setMenuOpen(false)}
              >
                {navCta.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <p className="lp-mobile-drawer__meta">
                {programInfo.pillarsTagline} · {programInfo.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
