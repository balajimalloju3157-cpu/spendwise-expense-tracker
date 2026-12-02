import {
  EXPENSE_CATEGORIES,
  ExpenseCategory,
  ExpenseFormErrors,
  ExpenseFormValues,
} from '../types/expense';

export function getTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRelativeDateISO(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const parsed = new Date(year, month, day);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isValidExpenseCategory(value: unknown): value is ExpenseCategory {
  return (
    typeof value === 'string' &&
    (EXPENSE_CATEGORIES as readonly string[]).includes(value)
  );
}

export function validateExpenseForm(values: ExpenseFormValues): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};

  const trimmedTitle = values.title.trim();
  if (!trimmedTitle) {
    errors.title = 'Enter a title for this expense.';
  } else if (trimmedTitle.length > 100) {
    errors.title = 'Title must be 100 characters or fewer.';
  }

  const normalizedAmount = values.amount.trim();
  const parsedAmount = Number(normalizedAmount);
  if (!normalizedAmount) {
    errors.amount = 'Enter an amount.';
  } else if (Number.isNaN(parsedAmount) || !Number.isFinite(parsedAmount)) {
    errors.amount = 'Enter a valid numeric amount.';
  } else if (parsedAmount <= 0) {
    errors.amount = 'Amount must be greater than $0.00.';
  } else if (parsedAmount > 1_000_000) {
    errors.amount = 'Amount cannot exceed $1,000,000.00.';
  }

  if (!isValidExpenseCategory(values.category)) {
    errors.category = 'Select a valid category.';
  }

  if (!values.date || !/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Select a valid date.';
  }

  return errors;
}
