import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Twitter, MessageCircle, Instagram, Youtube } from 'lucide-react';
import { socialLinks } from '../data/content';

const icons = { Twitter, Discord: MessageCircle, Instagram, YouTube: Youtube };

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Games', path: '/games' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

function scrollPageTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const go = (path) => (e) => {
    e.preventDefault();
    if (location.pathname === path) {
      scrollPageTop();
      return;
    }
    navigate(path);
    requestAnimationFrame(scrollPageTop);
  };

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand-col">
            <div className="footer__brand">
              <img src="/logo.png" alt="FAMZ Games" className="footer__brand-logo" />
            </div>
            <p className="footer__tagline">
              Creating immersive gaming experiences that bring players together from around the world.
            </p>
            {socialLinks.length > 0 && (
              <div className="footer__socials">
                {socialLinks.map((s) => {
                  const Icon = icons[s.name];
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__social interactive"
                      aria-label={s.name}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="footer__col">
            <h4>Quick Links</h4>
            {quickLinks.map((l) => (
              <Link key={l.path} to={l.path} className="interactive" onClick={go(l.path)}>
                {l.name}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <h4>Connect With Us</h4>
            <a href="mailto:info@famzgames.com" className="interactive">
              info@famzgames.com
            </a>
            <a href="tel:+923324486732" className="interactive">
              +92 332 4486732
            </a>
            <span>Lahore, Pakistan</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {year} FAMZ Games. All rights reserved.</span>
          <div className="footer__legal">
            <a href="/privacy.html" className="interactive">
              Privacy Policy
            </a>
            <a href="/terms.html" className="interactive">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
