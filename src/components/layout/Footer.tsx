import { Link } from "react-router-dom";

import Logo from "../common/Logo";
import { footerLinks } from "../../data/navigationLinks";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__container">
          <div className="footer__brand">
            <Logo />

            <p className="footer__tagline">THE ART OF TIMELESS DESIGN</p>

            <p className="footer__description">
              A considered collection of timepieces, where precision meets
              timeless design.
            </p>
          </div>

          <div className="footer__column">
            <h3>THE COLLECTION</h3>

            {footerLinks.shop.map((link) => (
              <Link key={link.label} to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer__column">
            <h3>INFORMATION</h3>

            {footerLinks.information.map((link) => (
              <Link key={link.label} to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer__column">
            <h3>CLIENT CARE</h3>

            {footerLinks.support.map((link) => (
              <Link key={link.label} to={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="footer__column footer__social">
            <h3>FOLLOW ORVÉN</h3>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <span>© 2026 ORVÉN. ALL RIGHTS RESERVED.</span>

          <span>CRAFTED FOR THOSE WHO VALUE TIME.</span>

          <Link to="/shop">BACK TO TOP ↑</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
