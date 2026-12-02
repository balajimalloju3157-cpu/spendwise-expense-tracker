import {RotateCcw} from 'lucide-react';
import {useMemo, useRef, useState} from 'react';
import {
  CategoryBreakdown,
  CategoryBreakdownItem,
} from './components/CategoryBreakdown';
import {EditExpenseModal} from './components/EditExpenseModal';
import {ExpenseForm} from './components/ExpenseForm';
import {ResetConfirmModal} from './components/ResetConfirmModal';
import {SummaryDashboard} from './components/SummaryDashboard';
import {TransactionList} from './components/TransactionList';
import {useExpenses} from './hooks/useExpenses';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  SortOption,
} from './types/expense';

export default function App() {
  const {
    expenses,
    addExpense,
    updateExpense,
    deleteExpense,
    resetToSampleData,
  } = useExpenses();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    ExpenseCategory | 'All'
  >('All');
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const createTitleInputRef = useRef<HTMLInputElement>(null);

  const analytics = useMemo(() => {
    const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);
    const transactionCount = expenses.length;

    const totalsByCategory = new Map<
      ExpenseCategory,
      {amount: number; count: number}
    >();
    for (const category of EXPENSE_CATEGORIES) {
      totalsByCategory.set(category, {amount: 0, count: 0});
    }

    for (const item of expenses) {
      const current = totalsByCategory.get(item.category);
      if (current) {
        current.amount += item.amount;
        current.count += 1;
      }
    }

    const breakdown: CategoryBreakdownItem[] = EXPENSE_CATEGORIES.map(
      (category) => {
        const entry = totalsByCategory.get(category) ?? {amount: 0, count: 0};
        return {
          category,
          amount: entry.amount,
          count: entry.count,
          percentage: totalAmount > 0 ? (entry.amount / totalAmount) * 100 : 0,
        };
      },
    ).sort((a, b) => b.amount - a.amount);

    const topItem = breakdown[0];
    const highestCategory =
      totalAmount > 0 && topItem && topItem.amount > 0
        ? {
            category: topItem.category,
            amount: topItem.amount,
            percentage: topItem.percentage,
          }
        : null;

    return {
      totalAmount,
      transactionCount,
      breakdown,
      highestCategory,
    };
  }, [expenses]);

  const filteredAndSortedExpenses = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = expenses.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        item.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'date-desc': {
          const dateDiff = b.date.localeCompare(a.date);
          return dateDiff !== 0 ? dateDiff : b.createdAt - a.createdAt;
        }
        case 'date-asc': {
          const dateDiff = a.date.localeCompare(b.date);
          return dateDiff !== 0 ? dateDiff : a.createdAt - b.createdAt;
        }
        case 'amount-desc': {
          const amountDiff = b.amount - a.amount;
          return amountDiff !== 0 ? amountDiff : b.date.localeCompare(a.date);
        }
        case 'amount-asc': {
          const amountDiff = a.amount - b.amount;
          return amountDiff !== 0 ? amountDiff : b.date.localeCompare(a.date);
        }
      }
    });
  }, [expenses, searchQuery, selectedCategory, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const handleFocusCreateForm = () => {
    createTitleInputRef.current?.focus();
    createTitleInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  const handleConfirmReset = () => {
    resetToSampleData();
    handleClearFilters();
    setSortBy('date-desc');
    setIsResetModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Expense Ledger
          </a>

          <button
            type="button"
            onClick={() => setIsResetModalOpen(true)}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Sample Data</span>
          </button>
        </div>
      </header>

      <main
        id="top"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Expense Overview
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track daily spending, inspect category distribution, and manage
              your transaction ledger.
            </p>
          </div>
        </div>

        <SummaryDashboard
          totalAmount={analytics.totalAmount}
          transactionCount={analytics.transactionCount}
          highestCategory={analytics.highestCategory}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-6">
            <ExpenseForm
              onAddExpense={addExpense}
              titleInputRef={createTitleInputRef}
            />
            <CategoryBreakdown
              items={analytics.breakdown}
              totalAmount={analytics.totalAmount}
              activeCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>

          <div className="lg:col-span-8">
            <TransactionList
              expenses={filteredAndSortedExpenses}
              totalCount={expenses.length}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onEdit={setEditingExpense}
              onDelete={deleteExpense}
              onClearFilters={handleClearFilters}
              onFocusCreateForm={handleFocusCreateForm}
              onRequestReset={() => setIsResetModalOpen(true)}
            />
          </div>
        </div>
      </main>

      <EditExpenseModal
        expense={editingExpense}
        onClose={() => setEditingExpense(null)}
        onSave={updateExpense}
      />

      <ResetConfirmModal
        isOpen={isResetModalOpen}
        onCancel={() => setIsResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}
