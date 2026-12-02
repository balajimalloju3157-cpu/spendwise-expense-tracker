import {useCallback, useEffect, useState} from 'react';
import {createSampleExpenses, EXPENSES_STORAGE_KEY} from '../data/sampleExpenses';
import {Expense, ExpenseCategory} from '../types/expense';
import {isValidExpenseCategory} from '../utils/formatters';

function parseStoredExpenses(raw: string): Expense[] | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    const valid: Expense[] = [];
    for (const item of parsed) {
      if (
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Expense).id === 'string' &&
        typeof (item as Expense).title === 'string' &&
        typeof (item as Expense).amount === 'number' &&
        Number.isFinite((item as Expense).amount) &&
        (item as Expense).amount > 0 &&
        isValidExpenseCategory((item as Expense).category) &&
        typeof (item as Expense).date === 'string'
      ) {
        valid.push({
          id: (item as Expense).id,
          title: (item as Expense).title,
          amount: Math.round((item as Expense).amount * 100) / 100,
          category: (item as Expense).category,
          date: (item as Expense).date,
          createdAt:
            typeof (item as Expense).createdAt === 'number'
              ? (item as Expense).createdAt
              : Date.now(),
        });
      }
    }
    return valid;
  } catch {
    return null;
  }
}

function loadInitialExpenses(): Expense[] {
  if (typeof window === 'undefined') {
    return createSampleExpenses();
  }

  try {
    const stored = window.localStorage.getItem(EXPENSES_STORAGE_KEY);
    if (stored === null) {
      const initial = createSampleExpenses();
      window.localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = parseStoredExpenses(stored);
    if (parsed === null) {
      const fallback = createSampleExpenses();
      window.localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(fallback));
      return fallback;
    }

    return parsed;
  } catch {
    return createSampleExpenses();
  }
}

export interface ExpenseInput {
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `exp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>(loadInitialExpenses);

  useEffect(() => {
    try {
      window.localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Ignore storage quota or private-mode write errors gracefully
    }
  }, [expenses]);

  const addExpense = useCallback((input: ExpenseInput) => {
    const newExpense: Expense = {
      id: generateId(),
      title: input.title.trim(),
      amount: Math.round(input.amount * 100) / 100,
      category: input.category,
      date: input.date,
      createdAt: Date.now(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  }, []);

  const updateExpense = useCallback((id: string, input: ExpenseInput) => {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              title: input.title.trim(),
              amount: Math.round(input.amount * 100) / 100,
              category: input.category,
              date: input.date,
            }
          : item,
      ),
    );
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetToSampleData = useCallback(() => {
    const samples = createSampleExpenses();
    setExpenses(samples);
    return samples;
  }, []);

  return {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    resetToSampleData,
  };
}
