import {CATEGORY_STYLES, ExpenseCategory} from '../types/expense';
import {formatCurrency} from '../utils/formatters';
import {CategoryIcon} from './CategoryBadge';

interface SummaryDashboardProps {
  totalAmount: number;
  transactionCount: number;
  highestCategory: {
    category: ExpenseCategory;
    amount: number;
    percentage: number;
  } | null;
}

export function SummaryDashboard({
  totalAmount,
  transactionCount,
  highestCategory,
}: SummaryDashboardProps) {
  const averageAmount = transactionCount > 0 ? totalAmount / transactionCount : 0;

  return (
    <section aria-label="Expense summary" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">Total Expenses</span>
        <div className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
          {formatCurrency(totalAmount)}
        </div>
        <p className="text-xs text-slate-500 tabular-nums">
          {transactionCount === 0
            ? 'No recorded expenses'
            : `Avg. ${formatCurrency(averageAmount)} per transaction`}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">Transaction Count</span>
        <div className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
          {transactionCount}
        </div>
        <p className="text-xs text-slate-500">
          {transactionCount === 1 ? 'Recorded entry' : 'Recorded entries'}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2">
        <span className="text-xs font-medium text-slate-500">Highest Spending Category</span>
        {highestCategory ? (
          <>
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`inline-flex items-center justify-center w-7 h-7 rounded-md border shrink-0 ${CATEGORY_STYLES[highestCategory.category].badgeBg} ${CATEGORY_STYLES[highestCategory.category].badgeBorder}`}
              >
                <CategoryIcon
                  category={highestCategory.category}
                  className={`w-4 h-4 ${CATEGORY_STYLES[highestCategory.category].iconColor}`}
                />
              </span>
              <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 truncate">
                {highestCategory.category}
              </span>
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              {formatCurrency(highestCategory.amount)}{' '}
              <span aria-hidden="true">·</span>{' '}
              {highestCategory.percentage.toFixed(1)}% of total
            </p>
          </>
        ) : (
          <>
            <div className="text-lg sm:text-xl font-semibold text-slate-400">—</div>
            <p className="text-xs text-slate-500">Add an expense to see top category</p>
          </>
        )}
      </div>
    </section>
  );
}
