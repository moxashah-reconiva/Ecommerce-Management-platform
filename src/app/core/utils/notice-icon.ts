import {
  LucideCreditCard,
  LucideIconInput,
  LucidePackage,
  LucideShoppingCart,
  LucideStar,
  LucideUsers,
} from '@lucide/angular';

export function noticeIcon(kind: string): LucideIconInput {
  if (kind === 'payment') return LucideCreditCard;
  if (kind === 'stock') return LucidePackage;
  if (kind === 'customer') return LucideUsers;
  if (kind === 'review') return LucideStar;
  return LucideShoppingCart;
}
