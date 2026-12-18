import {
  Car,
  CircleCheck,
  ClipboardList,
  Flower2,
  Gem,
  MessageCircle,
  MousePointerClick,
  Route,
  Search,
  Send,
  ShieldCheck,
  UserRound,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";
import type { IconName } from "@/types";

const map = {
  car: Car,
  chauffeur: UserRound,
  planning: ClipboardList,
  message: MessageCircle,
  search: Search,
  select: MousePointerClick,
  send: Send,
  confirm: CircleCheck,
  gem: Gem,
  flower: Flower2,
  route: Route,
  shield: ShieldCheck,
} satisfies Record<IconName, ComponentType<LucideProps>>;

/** Renders a content-referenced icon by name. */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = map[name];
  return <Component aria-hidden strokeWidth={1.25} {...props} />;
}
