// All icons used on the site, from Lucide (https://lucide.dev).
// Importing them by name keeps the download small.
import {
  Percent, Scale, HandCoins, Users, Zap, PaintRoller, Cake, CalendarRange, Hourglass, PackageX,
  Truck, Package, Clock, Plane, ImageDown, ShoppingCart, House, CalendarDays, Sun, Briefcase, Image,
  HeartPulse, Wrench,
} from 'lucide-react';

const icons = {
  Percent, Scale, HandCoins, Users, Zap, PaintRoller, Cake, CalendarRange, Hourglass, PackageX,
  Truck, Package, Clock, Plane, ImageDown, ShoppingCart, House, CalendarDays, Sun, Briefcase, Image,
  HeartPulse,
};

export function Icon({ name, ...props }) {
  const Cmp = icons[name] || Wrench;
  return <Cmp aria-hidden="true" {...props} />;
}
