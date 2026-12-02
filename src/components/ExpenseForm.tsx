import {Plus} from 'lucide-react';
import {FormEvent, RefObject, useState} from 'react';
import {
  EXPENSE_CATEGORIES,
  ExpenseCategory,
  ExpenseFormErrors,
  ExpenseFormValues,
} from '../types/expense';
import {getTodayISO, validateExpenseForm} from '../utils/formatters';

interface ExpenseFormProps {
  onAddExpense: (values: {
    title: string;
    amount: number;
    category: ExpenseCategory;
    date: string;
  }) => void;
  titleInputRef?: RefObject<HTMLInputElement | null>;
}

export function ExpenseForm({onAddExpense, titleInputRef}: ExpenseFormProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Food & Dining');
  const [date, setDate] = useState<string>(getTodayISO);
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [justAdded, setJustAdded] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const values: ExpenseFormValues = {title, amount, category, date};
    const validationErrors = validateExpenseForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAddExpense({
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
    });

    setTitle('');
    setAmount('');
    setCategory('Food & Dining');
    setDate(getTodayISO());
    setErrors({});
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <section
      aria-labelledby="add-expense-heading"
      className="bg-white border border-slate-200 rounded-xl p-5"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2
          id="add-expense-heading"
          className="text-base font-semibold text-slate-900"
        >
          Add Expense
        </h2>
        {justAdded && (
          <span className="text-xs font-medium text-teal-700" role="status">
            Saved
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="create-expense-title"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Title
          </label>
          <input
            ref={titleInputRef}
            id="create-expense-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({...prev, title: undefined}));
            }}
            placeholder="e.g., Coffee & pastry"
            maxLength={100}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'create-title-error' : undefined}
            className={`w-full h-10 px-3 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
              errors.title ? 'border-red-400' : 'border-slate-200'
            }`}
          />
          {errors.title && (
            <p id="create-title-error" className="mt-1 text-xs text-red-600">
              {errors.title}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="create-expense-amount"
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
                id="create-expense-amount"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) setErrors((prev) => ({...prev, amount: undefined}));
                }}
                placeholder="0.00"
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? 'create-amount-error' : undefined}
                className={`w-full h-10 pl-7 pr-3 text-sm font-mono tabular-nums bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
                  errors.amount ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.amount && (
              <p id="create-amount-error" className="mt-1 text-xs text-red-600">
                {errors.amount}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="create-expense-date"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Date
            </label>
            <input
              id="create-expense-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors((prev) => ({...prev, date: undefined}));
              }}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'create-date-error' : undefined}
              className={`w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border rounded-lg text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
                errors.date ? 'border-red-400' : 'border-slate-200'
              }`}
            />
            {errors.date && (
              <p id="create-date-error" className="mt-1 text-xs text-red-600">
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="create-expense-category"
            className="block text-xs font-medium text-slate-700 mb-1.5"
          >
            Category
          </label>
          <select
            id="create-expense-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as ExpenseCategory);
              if (errors.category) setErrors((prev) => ({...prev, category: undefined}));
            }}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'create-category-error' : undefined}
            className={`w-full h-10 px-3 text-sm bg-white border rounded-lg text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 ${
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
            <p id="create-category-error" className="mt-1 text-xs text-red-600">
              {errors.category}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full h-10 px-4 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 active:bg-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Expense</span>
        </button>
      </form>
    </section>
  );
}
