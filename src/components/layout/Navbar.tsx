import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import './Navbar.css';

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className={`navbar-wrapper ${isScrolled ? 'is-scrolled' : ''}`}>
        <nav className="navbar" aria-label="Primary navigation">
          <a id="nav-brand-link" href="#top" className="navbar-brand" onClick={closeMenu}>
            <span className="navbar-monogram" aria-hidden="true">
              {profile.monogram}
            </span>
            <span>{profile.name}</span>
          </a>

          <ul className="navbar-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  id={`nav-link-${item.id}`}
                  href={item.href}
                  className={`navbar-link ${activeId === item.id ? 'is-active' : ''}`}
                  aria-current={activeId === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <a
              id="nav-resume-link"
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="navbar-resume"
            >
              <Download size={15} strokeWidth={2} aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              id="mobile-menu-toggle"
              type="button"
              className="navbar-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X size={20} strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`mobile-menu-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        id="mobile-navigation-drawer"
        className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-menu-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                id={`mobile-nav-link-${item.id}`}
                href={item.href}
                className={`mobile-menu-link ${activeId === item.id ? 'is-active' : ''}`}
                onClick={closeMenu}
                tabIndex={mobileOpen ? 0 : -1}
              >
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-footer">
          <a
            id="mobile-resume-link"
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="btn btn-primary"
            onClick={closeMenu}
            tabIndex={mobileOpen ? 0 : -1}
          >
            <Download size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>Download My Resume</span>
          </a>
        </div>
      </div>
    </>
  );
}
