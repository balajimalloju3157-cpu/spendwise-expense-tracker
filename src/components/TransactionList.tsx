import {
  ArrowUpDown,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {useState} from 'react';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  SortOption,
} from '../types/expense';
import {formatCurrency, formatDisplayDate} from '../utils/formatters';
import {CategoryBadge} from './CategoryBadge';

interface TransactionListProps {
  expenses: Expense[];
  totalCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: ExpenseCategory | 'All';
  onCategoryChange: (category: ExpenseCategory | 'All') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  onClearFilters: () => void;
  onFocusCreateForm: () => void;
  onRequestReset: () => void;
}

export function TransactionList({
  expenses,
  totalCount,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onEdit,
  onDelete,
  onClearFilters,
  onFocusCreateForm,
  onRequestReset,
}: TransactionListProps) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredTotal = expenses.reduce((sum, item) => sum + item.amount, 0);
  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== 'All';

  return (
    <section
      aria-labelledby="transactions-heading"
      className="bg-white border border-slate-200 rounded-xl flex flex-col"
    >
      <div className="p-5 border-b border-slate-100 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <h2
              id="transactions-heading"
              className="text-base font-semibold text-slate-900"
            >
              Transactions
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {hasActiveFilters
                ? `${expenses.length} of ${totalCount}`
                : `${totalCount} ${totalCount === 1 ? 'entry' : 'entries'}`}
            </span>
          </div>

          {hasActiveFilters && expenses.length > 0 && (
            <div className="text-xs text-slate-600 tabular-nums">
              Filtered total:{' '}
              <span className="font-mono font-semibold text-slate-900">
                {formatCurrency(filteredTotal)}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="relative sm:col-span-5">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by title..."
              aria-label="Search expenses by title"
              className="w-full h-10 pl-9 pr-9 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="sm:col-span-4">
            <select
              value={selectedCategory}
              onChange={(e) =>
                onCategoryChange(e.target.value as ExpenseCategory | 'All')
              }
              aria-label="Filter by category"
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 transition-colors"
            >
              <option value="All">All Categories</option>
              {EXPENSE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="relative sm:col-span-3">
            <ArrowUpDown
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort transactions"
              className="w-full h-10 pl-8 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 transition-colors"
            >
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
          </div>
        </div>
      </div>

      {totalCount === 0 ? (
        <div className="px-6 py-14 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No expenses recorded yet
          </p>
          <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
            Add your first expense using the form or restore the default sample
            transactions.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onFocusCreateForm}
              className="h-10 px-4 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add First Expense
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="h-10 px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore Sample Data</span>
            </button>
          </div>
        </div>
      ) : expenses.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No matching expenses found
          </p>
          <p className="mt-1 text-sm text-slate-500 max-w-sm mx-auto">
            No transactions match your current search query or category filter.
          </p>
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 h-10 px-4 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100" aria-label="Expense list">
          {expenses.map((expense) => {
            const isConfirming = confirmDeleteId === expense.id;

            return (
              <li
                key={expense.id}
                className="px-5 py-3.5 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 sm:justify-start">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {expense.title}
                      </p>
                      <span className="sm:hidden text-sm font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                        {formatCurrency(expense.amount)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <CategoryBadge category={expense.category} />
                      <span aria-hidden="true">·</span>
                      <time
                        dateTime={expense.date}
                        className="font-mono tabular-nums text-slate-500"
                      >
                        {formatDisplayDate(expense.date)}
                      </time>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="hidden sm:inline-block text-sm font-mono font-semibold text-slate-900 tabular-nums min-w-[5.5rem] text-right">
                      {formatCurrency(expense.amount)}
                    </span>

                    {isConfirming ? (
                      <div
                        className="flex items-center gap-1.5"
                        role="group"
                        aria-label={`Confirm deletion of ${expense.title}`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onDelete(expense.id);
                            setConfirmDeleteId(null);
                          }}
                          className="h-9 px-3 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteId(null);
                            onEdit(expense);
                          }}
                          aria-label={`Edit ${expense.title}`}
                          title="Edit transaction"
                          className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                        >
                          <Pencil className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(expense.id)}
                          aria-label={`Delete ${expense.title}`}
                          title="Delete transaction"
                          className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
