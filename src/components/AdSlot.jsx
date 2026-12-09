import { ADS_ENABLED } from '../config.js';

// Reserved space for future ads, affiliate links or sponsored tools.
// It renders nothing today. When you are ready, set ADS_ENABLED = true in src/config.js
// and put your ad code here. Tools always stay free.
export default function AdSlot({ name }) {
  if (!ADS_ENABLED) return null;
  return <aside className="ad-slot" data-slot={name} aria-label="Advertisement" />;
}
