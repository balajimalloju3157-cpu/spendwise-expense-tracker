import {X} from 'lucide-react';
import {FormEvent, useEffect, useRef, useState} from 'react';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  ExpenseFormErrors,
  ExpenseFormValues,
} from '../types/expense';
import {validateExpenseForm} from '../utils/formatters';

interface EditExpenseModalProps {
  expense: Expense | null;
  onClose: () => void;
  onSave: (
    id: string,
    values: {
      title: string;
      amount: number;
      category: ExpenseCategory;
      date: string;
    },
  ) => void;
}

export function EditExpenseModal({
  expense,
  onClose,
  onSave,
}: EditExpenseModalProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Food & Dining');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState<ExpenseFormErrors>({});

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!expense) return;
    setTitle(expense.title);
    setAmount(expense.amount.toFixed(2));
    setCategory(expense.category);
    setDate(expense.date);
    setErrors({});

    const rafId = window.requestAnimationFrame(() => {
      titleInputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [expense]);

  useEffect(() => {
    if (!expense) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expense, onClose]);

  if (!expense) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values: ExpenseFormValues = {title, amount, category, date};
    const validationErrors = validateExpenseForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(expense.id, {
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-expense-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2
            id="edit-expense-modal-title"
            className="text-base font-semibold text-slate-900"
          >
            Edit Expense
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit modal"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-5 space-y-4">
          <div>
            <label
              htmlFor="edit-expense-title"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Title
            </label>
            <input
              ref={titleInputRef}
              id="edit-expense-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({...prev, title: undefined}));
              }}
              maxLength={100}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'edit-title-error' : undefined}
              className={`w-full h-10 px-3 text-sm bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
                errors.title ? 'border-red-400' : 'border-slate-200'
              }`}
            />
            {errors.title && (
              <p id="edit-title-error" className="mt-1 text-xs text-red-600">
                {errors.title}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="edit-expense-amount"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Amount (USD)
              </label>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-mono"
                >
                  $
                </span>
                <input
                  id="edit-expense-amount"
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  min="0.01"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (errors.amount)
                      setErrors((prev) => ({...prev, amount: undefined}));
                  }}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'edit-amount-error' : undefined}
                  className={`w-full h-10 pl-7 pr-3 text-sm font-mono tabular-nums bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
                    errors.amount ? 'border-red-400' : 'border-slate-200'
                  }`}
                />
              </div>
              {errors.amount && (
                <p id="edit-amount-error" className="mt-1 text-xs text-red-600">
                  {errors.amount}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="edit-expense-date"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Date
              </label>
              <input
                id="edit-expense-date"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({...prev, date: undefined}));
                }}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'edit-date-error' : undefined}
                className={`w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
                  errors.date ? 'border-red-400' : 'border-slate-200'
                }`}
              />
              {errors.date && (
                <p id="edit-date-error" className="mt-1 text-xs text-red-600">
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-expense-category"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Category
            </label>
            <select
              id="edit-expense-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as ExpenseCategory);
                if (errors.category)
                  setErrors((prev) => ({...prev, category: undefined}));
              }}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'edit-category-error' : undefined}
              className={`w-full h-10 px-3 text-sm bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
                errors.category ? 'border-red-400' : 'border-slate-200'
              }`}
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p id="edit-category-error" className="mt-1 text-xs text-red-600">
                {errors.category}
              </p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 px-4 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
