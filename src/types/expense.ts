export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Utilities & Bills',
  'Entertainment',
  'Shopping',
  'Healthcare',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export type SortOption =
  | 'date-desc'
  | 'date-asc'
  | 'amount-desc'
  | 'amount-asc';

export interface ExpenseFormValues {
  title: string;
  amount: string;
  category: ExpenseCategory;
  date: string;
}

export interface ExpenseFormErrors {
  title?: string;
  amount?: string;
  category?: string;
  date?: string;
}

export interface CategoryStyle {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  barColor: string;
  iconColor: string;
}

export const CATEGORY_STYLES: Record<ExpenseCategory, CategoryStyle> = {
  'Food & Dining': {
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    badgeBorder: 'border-amber-200',
    barColor: 'bg-amber-500',
    iconColor: 'text-amber-700',
  },
  Transportation: {
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-800',
    badgeBorder: 'border-sky-200',
    barColor: 'bg-sky-500',
    iconColor: 'text-sky-700',
  },
  'Utilities & Bills': {
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-800',
    badgeBorder: 'border-indigo-200',
    barColor: 'bg-indigo-500',
    iconColor: 'text-indigo-700',
  },
  Entertainment: {
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-800',
    badgeBorder: 'border-violet-200',
    barColor: 'bg-violet-500',
    iconColor: 'text-violet-700',
  },
  Shopping: {
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-800',
    badgeBorder: 'border-rose-200',
    barColor: 'bg-rose-500',
    iconColor: 'text-rose-700',
  },
  Healthcare: {
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-800',
    badgeBorder: 'border-emerald-200',
    barColor: 'bg-emerald-600',
    iconColor: 'text-emerald-700',
  },
};
