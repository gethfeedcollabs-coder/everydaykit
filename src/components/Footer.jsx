import { Link } from '../lib/router.jsx';
import { categories } from '../data/categories.js';
import { TAGLINE } from '../config.js';
import Logo from './Logo.jsx';
import CoffeeButton from './CoffeeButton.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>{TAGLINE}</p>
          <p className="footer__note">Free, no sign-up. Your data stays in your browser.</p>
          <CoffeeButton />
        </div>
        <nav className="footer__col" aria-label="Categories">
          <h2>Categories</h2>
          {categories.slice(0, 7).map((c) => (
            <Link key={c.slug} to={`/categories/${c.slug}/`}>
              {c.name}
            </Link>
          ))}
        </nav>
        <nav className="footer__col" aria-label="Site">
          <h2>EverydayKit</h2>
          <Link to="/tools/">All tools</Link>
          <Link to="/about/">About</Link>
          <Link to="/privacy/">Privacy Policy</Link>
          <Link to="/contact/">Contact</Link>
          <Link to="/suggest/">Suggest a Tool</Link>
        </nav>
      </div>
      <div className="container footer__bottom">© {new Date().getFullYear()} EverydayKit</div>
    </footer>
  );
}
