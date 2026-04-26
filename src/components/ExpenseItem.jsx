import { useState, useEffect, useCallback } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';
import { CATEGORY_MAP } from '../constants/categories';
import { Trash2, AlertTriangle } from 'lucide-react';

export default function ExpenseItem({ expense }) {
  const { dispatch } = useExpenseContext();
  const [confirming, setConfirming] = useState(false);

  const cat = CATEGORY_MAP[expense.category] || CATEGORY_MAP['other'];
  const CatIcon = cat.Icon;

  // Auto-revert confirm state after 3 seconds
  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 3000);
    return () => clearTimeout(timer);
  }, [confirming]);

  const handleDelete = useCallback(() => {
    if (confirming) {
      dispatch({ type: 'DELETE_EXPENSE', payload: expense.id });
    } else {
      setConfirming(true);
    }
  }, [confirming, dispatch, expense.id]);

  const formattedDate = new Date(expense.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="group flex items-center gap-3 rounded-xl border border-dark-600/40 bg-dark-700/50 px-4 py-3 transition-all duration-200 hover:border-dark-500/60 hover:bg-dark-700/80 animate-slide-in">
      {/* Category Icon */}
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${cat.bgClass}`}>
        <CatIcon className={`h-5 w-5 ${cat.textClass}`} />
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-dark-50">{expense.title}</p>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-xs text-dark-300">{formattedDate}</span>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cat.bgClass} ${cat.textClass} border ${cat.borderClass}`}>
            {cat.label}
          </span>
        </div>
      </div>

      {/* Amount */}
      <p className="shrink-0 text-sm font-bold text-dark-50 tabular-nums">
        ₹{expense.amount.toLocaleString('en-IN')}
      </p>

      {/* Delete Button */}
      <button
        id={`delete-expense-${expense.id}`}
        onClick={handleDelete}
        className={`shrink-0 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
          confirming
            ? 'bg-danger/20 text-danger border border-danger/40 animate-pulse-soft'
            : 'text-dark-300 hover:bg-danger/10 hover:text-danger'
        }`}
        title={confirming ? 'Click again to confirm' : 'Delete expense'}
      >
        {confirming ? (
          <>
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Confirm?</span>
          </>
        ) : (
          <Trash2 className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
