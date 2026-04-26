import { createContext, useContext, useReducer } from 'react';

/* ── Seed Data ── */
const today = new Date();
const thisMonth = today.getMonth();
const thisYear = today.getFullYear();

// Helper to create a date string in YYYY-MM-DD format
const d = (year, month, day) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

const SEED_EXPENSES = [
  { id: 1, title: 'Groceries at BigBasket', amount: 1850, category: 'food', date: d(thisYear, thisMonth, 2) },
  { id: 2, title: 'Uber to Office', amount: 340, category: 'transport', date: d(thisYear, thisMonth, 5) },
  { id: 3, title: 'Netflix Subscription', amount: 649, category: 'entertainment', date: d(thisYear, thisMonth, 1) },
  { id: 4, title: 'Running Shoes', amount: 4299, category: 'shopping', date: d(thisYear, thisMonth, 8) },
  { id: 5, title: 'Electricity Bill', amount: 2100, category: 'utilities', date: d(thisYear, thisMonth, 10) },
  { id: 6, title: 'Gym Membership', amount: 1500, category: 'health', date: d(thisYear, thisMonth - 1 >= 0 ? thisMonth - 1 : 11, 15) },
  { id: 7, title: 'Udemy Course', amount: 499, category: 'education', date: d(thisYear, thisMonth - 1 >= 0 ? thisMonth - 1 : 11, 20) },
  { id: 8, title: 'Weekend Brunch', amount: 1200, category: 'food', date: d(thisYear, thisMonth - 1 >= 0 ? thisMonth - 1 : 11, 25) },
];

let nextId = SEED_EXPENSES.length + 1;

/* ── Reducer ── */
function expenseReducer(state, action) {
  switch (action.type) {
    case 'ADD_EXPENSE':
      return [{ ...action.payload, id: nextId++ }, ...state];
    case 'DELETE_EXPENSE':
      return state.filter((exp) => exp.id !== action.payload);
    default:
      return state;
  }
}

/* ── Context ── */
const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [expenses, dispatch] = useReducer(expenseReducer, SEED_EXPENSES);

  return (
    <ExpenseContext.Provider value={{ expenses, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenseContext() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenseContext must be used within ExpenseProvider');
  return ctx;
}
