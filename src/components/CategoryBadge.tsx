import {
  Car,
  Film,
  HeartPulse,
  ShoppingBag,
  Utensils,
  Zap,
} from 'lucide-react';
import {CATEGORY_STYLES, ExpenseCategory} from '../types/expense';

export function CategoryIcon({
  category,
  className = 'w-3.5 h-3.5',
}: {
  category: ExpenseCategory;
  className?: string;
}) {
  switch (category) {
    case 'Food & Dining':
      return <Utensils className={className} aria-hidden="true" />;
    case 'Transportation':
      return <Car className={className} aria-hidden="true" />;
    case 'Utilities & Bills':
      return <Zap className={className} aria-hidden="true" />;
    case 'Entertainment':
      return <Film className={className} aria-hidden="true" />;
    case 'Shopping':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'Healthcare':
      return <HeartPulse className={className} aria-hidden="true" />;
  }
}

export function CategoryBadge({category}: {category: ExpenseCategory}) {
  const style = CATEGORY_STYLES[category];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${style.badgeBg} ${style.badgeText} ${style.badgeBorder}`}
    >
      <CategoryIcon category={category} className={`w-3 h-3 ${style.iconColor}`} />
      <span>{category}</span>
    </span>
  );
}
