import {CATEGORY_STYLES, ExpenseCategory} from '../types/expense';
import {formatCurrency} from '../utils/formatters';
import {CategoryIcon} from './CategoryBadge';

export interface CategoryBreakdownItem {
  category: ExpenseCategory;
  amount: number;
  percentage: number;
  count: number;
}

interface CategoryBreakdownProps {
  items: CategoryBreakdownItem[];
  totalAmount: number;
  activeCategory: ExpenseCategory | 'All';
  onSelectCategory: (category: ExpenseCategory | 'All') => void;
}

export function CategoryBreakdown({
  items,
  totalAmount,
  activeCategory,
  onSelectCategory,
}: CategoryBreakdownProps) {
  return (
    <section
      aria-labelledby="category-breakdown-heading"
      className="bg-white border border-slate-200 rounded-xl p-5"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2
          id="category-breakdown-heading"
          className="text-base font-semibold text-slate-900"
        >
          Category Breakdown
        </h2>
        {activeCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-xs font-medium text-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Show all
          </button>
        )}
      </div>

      {totalAmount === 0 ? (
        <p className="text-sm text-slate-500 py-4">
          Category percentages will appear here once you add an expense.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const style = CATEGORY_STYLES[item.category];
            const isSelected = activeCategory === item.category;
            const barWidth = Math.max(0, Math.min(100, item.percentage));

            return (
              <button
                key={item.category}
                type="button"
                onClick={() =>
                  onSelectCategory(isSelected ? 'All' : item.category)
                }
                aria-pressed={isSelected}
                className={`w-full text-left rounded-lg px-2.5 py-2 -mx-2.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  isSelected
                    ? 'bg-slate-100/90'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="inline-flex items-center gap-2 font-medium text-slate-800 min-w-0">
                    <CategoryIcon
                      category={item.category}
                      className={`w-3.5 h-3.5 shrink-0 ${style.iconColor}`}
                    />
                    <span className="truncate">{item.category}</span>
                  </span>
                  <span className="font-mono tabular-nums text-slate-700 shrink-0">
                    {formatCurrency(item.amount)}{' '}
                    <span className="text-slate-400">
                      ({item.percentage.toFixed(0)}%)
                    </span>
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-sm overflow-hidden">
                  <div
                    className={`h-full rounded-sm transition-[width] duration-300 ease-out ${style.barColor}`}
                    style={{width: `${barWidth}%`}}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
