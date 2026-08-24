import {
  Trees,
  LayoutGrid,
  Waves,
  Flame,
  Lightbulb,
  ChefHat,
  Droplets,
  Wrench,
  Compass,
  PencilRuler,
  HardHat,
  ShieldCheck,
  Mail,
  Phone,
  User,
  ChevronLeft,
  ChevronRight,
  Globe,
  UserPlus,
} from "lucide-react";

const ICONS = {
  trees: Trees,
  "layout-grid": LayoutGrid,
  waves: Waves,
  flame: Flame,
  lightbulb: Lightbulb,
  "chef-hat": ChefHat,
  droplets: Droplets,
  wrench: Wrench,
  compass: Compass,
  "pencil-ruler": PencilRuler,
  "hard-hat": HardHat,
  "shield-check": ShieldCheck,
  mail: Mail,
  phone: Phone,
  user: User,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  globe: Globe,
  "user-plus": UserPlus,
};

export function Icon({ name, size = 20, color, strokeWidth = 1.5 }) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  return <Cmp size={size} color={color} strokeWidth={strokeWidth} />;
}
