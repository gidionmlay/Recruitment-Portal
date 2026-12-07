import { Link, useLocation, useNavigate } from 'react-router';
import { footerNavLinks, footerResourceLinks, programInfo } from '../../data';
import { BrandMark } from './BrandMark';
import { Container } from './Container';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;

    const targetId = href.slice(hashIndex + 1);
    if (location.pathname === '/') {
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', `/#${targetId}`);
      }
    } else {
      event.preventDefault();
      void navigate(`/#${targetId}`);
    }
  };

  return (
    <footer className="lp-footer">
      <Container>
        <div className="lp-footer__top">
          <div className="lp-footer__brand">
            <Link to="/">
              <BrandMark tone="dark" />
            </Link>
            <p className="lp-footer__tagline">{programInfo.pillarsTagline}</p>
            <p className="lp-footer__location">
              {programInfo.programLabel} · {programInfo.location}
            </p>
          </div>

          <div className="lp-footer__columns">
            <nav aria-label="Landing page sections">
              <h2 className="lp-footer__col-title">Program</h2>
              <ul className="lp-footer__list">
                {footerNavLinks.map(item => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="lp-footer__link"
                      onClick={event => handleAnchorClick(event, item.href)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Portal links">
              <h2 className="lp-footer__col-title">Recruitment</h2>
              <ul className="lp-footer__list">
                {footerResourceLinks.map(item => (
                  <li key={item.href}>
                    <Link to={item.href} className="lp-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="lp-footer__bottom">
          <span>
            © {programInfo.copyrightYear} {programInfo.organizationName}. All rights reserved.
          </span>
          <span>
            {programInfo.location} · {programInfo.footer.privacyNote}
          </span>
        </div>
      </Container>
    </footer>
  );
}

