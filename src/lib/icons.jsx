// All icons used on the site, from Lucide (https://lucide.dev).
// Importing them by name keeps the download small.
import {
  Percent, Scale, HandCoins, Users, Zap, PaintRoller, Cake, CalendarRange, Hourglass, PackageX,
  Truck, Package, Clock, Plane, ImageDown, ShoppingCart, House, CalendarDays, Sun, Briefcase, Image,
  HeartPulse, Wrench, Flame, Egg, Gauge, GlassWater, TrendingDown,
  Coins, Landmark, PiggyBank, BadgePercent, Ruler, AlarmClock, Timer, QrCode, KeyRound,
} from 'lucide-react';

const icons = {
  Percent, Scale, HandCoins, Users, Zap, PaintRoller, Cake, CalendarRange, Hourglass, PackageX,
  Truck, Package, Clock, Plane, ImageDown, ShoppingCart, House, CalendarDays, Sun, Briefcase, Image,
  HeartPulse, Flame, Egg, Gauge, GlassWater, TrendingDown,
  Coins, Landmark, PiggyBank, BadgePercent, Ruler, AlarmClock, Timer, QrCode, KeyRound,
};

export function Icon({ name, ...props }) {
  const Cmp = icons[name] || Wrench;
  return <Cmp aria-hidden="true" {...props} />;
}
