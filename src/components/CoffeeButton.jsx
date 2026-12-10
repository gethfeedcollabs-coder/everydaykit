// A plain "Buy me a coffee" link. No third-party script, so it stays fast and private.
import { Coffee } from 'lucide-react';
import { BUY_ME_A_COFFEE } from '../config.js';

export const coffeeUrl = BUY_ME_A_COFFEE ? `https://buymeacoffee.com/${BUY_ME_A_COFFEE}` : '';

export default function CoffeeButton({ className = '' }) {
  if (!coffeeUrl) return null;
  return (
    <a className={`coffee-btn ${className}`} href={coffeeUrl} target="_blank" rel="noopener">
      <Coffee size={17} aria-hidden="true" />
      <span>Buy me a coffee</span>
    </a>
  );
}

export function CoffeeCard() {
  if (!coffeeUrl) return null;
  return (
    <div className="card side-card coffee-card">
      <h2>Found this useful?</h2>
      <p>EverydayKit is free with no ads. A coffee helps keep it that way and pays for new tools.</p>
      <CoffeeButton />
    </div>
  );
}
