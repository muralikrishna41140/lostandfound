import {
  BriefcaseBusiness,
  Cat,
  CreditCard,
  KeyRound,
  Smartphone,
  Watch,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import type { ItemReport } from "@/types";

const symbols: Record<ItemReport["icon"], LucideIcon> = {
  key: KeyRound,
  bag: BriefcaseBusiness,
  earbuds: Smartphone,
  wallet: WalletCards,
  card: CreditCard,
  paw: Cat,
  phone: Smartphone,
  watch: Watch,
};

export function ItemSymbol({ name, size = 22 }: { name: ItemReport["icon"]; size?: number }) {
  const Icon = symbols[name];
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
