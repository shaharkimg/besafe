import {
  ArrowLeft,
  ArrowUpLeft,
  BatteryLow,
  BookOpen,
  CalendarCheck,
  Car,
  CaretDown,
  Chair,
  ChatCircleText,
  Check,
  Clock,
  Coffee,
  Drop,
  Envelope,
  ForkKnife,
  Hand,
  HandHeart,
  Heart,
  House,
  Info,
  MapPin,
  Phone,
  Pill,
  Printer,
  Scales,
  ShieldCheck,
  Siren,
  Thermometer,
  Tooth,
  Users,
  Warning,
  Waveform,
  WhatsappLogo,
  X,
  Buildings,
  Question,
  TextAa,
  Stethoscope,
} from "@phosphor-icons/react/ssr";
import type { IconProps } from "@phosphor-icons/react";

/**
 * One icon family for the whole site (Phosphor), one weight scale.
 * Content files reference icons by name so they stay framework-free.
 */
const map = {
  ArrowLeft,
  ArrowUpLeft,
  BatteryLow,
  BookOpen,
  CalendarCheck,
  Car,
  CaretDown,
  Chair,
  ChatCircleText,
  Check,
  Clock,
  Coffee,
  Drop,
  Envelope,
  ForkKnife,
  Hand,
  HandHeart,
  Heart,
  House,
  Info,
  MapPin,
  Phone,
  Pill,
  Printer,
  Scales,
  ShieldCheck,
  Siren,
  Thermometer,
  Tooth,
  Users,
  Warning,
  Waveform,
  WhatsappLogo,
  X,
  Buildings,
  Question,
  TextAa,
  Stethoscope,
} as const;

export type IconName = keyof typeof map;

export function Icon({
  name,
  size = 24,
  weight = "regular",
  ...rest
}: { name: string } & IconProps) {
  const C = map[name as IconName] ?? Info;
  return <C size={size} weight={weight} aria-hidden="true" focusable="false" {...rest} />;
}
