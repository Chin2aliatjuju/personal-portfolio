import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { SocialBrandIcon } from '../icons/BrandIcons';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="glass-surface tint-neutral footer-panel">
          <div className="footer-top">
            <div className="footer-brand">
              <p className="footer-name">{profile.name}</p>
              <p className="footer-tagline serif-accent" style={{ fontSize: '1.35rem', color: 'var(--ink-primary)' }}>
                {profile.footerTagline}
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="footer-nav">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-socials" aria-label="Footer social links">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={`${social.label} (opens in a new tab)`}
                  title={social.label}
                >
                  <SocialBrandIcon platform={social.platform} size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              &copy; {profile.copyrightYear} {profile.name}. All rights reserved.
            </p>
            <p>{profile.footerTagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
