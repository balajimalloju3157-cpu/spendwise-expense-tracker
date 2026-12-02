import {Expense} from '../types/expense';
import {getRelativeDateISO} from '../utils/formatters';

export const EXPENSES_STORAGE_KEY = 'expense_ledger_transactions_v1';

export function createSampleExpenses(): Expense[] {
  const now = Date.now();
  return [
    {
      id: 'sample-1',
      title: 'Trader Joe’s Weekly Groceries',
      amount: 86.45,
      category: 'Food & Dining',
      date: getRelativeDateISO(0),
      createdAt: now - 1000 * 60 * 60 * 2,
    },
    {
      id: 'sample-2',
      title: 'City Electric & Water Bill',
      amount: 142.8,
      category: 'Utilities & Bills',
      date: getRelativeDateISO(2),
      createdAt: now - 1000 * 60 * 60 * 48,
    },
    {
      id: 'sample-3',
      title: 'Metro Monthly Transit Pass',
      amount: 64.0,
      category: 'Transportation',
      date: getRelativeDateISO(4),
      createdAt: now - 1000 * 60 * 60 * 96,
    },
    {
      id: 'sample-4',
      title: 'Pharmacy Prescription Refill',
      amount: 34.5,
      category: 'Healthcare',
      date: getRelativeDateISO(6),
      createdAt: now - 1000 * 60 * 60 * 144,
    },
  ];
}
