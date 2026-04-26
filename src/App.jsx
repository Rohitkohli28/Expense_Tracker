import { useState } from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import { useExpenseStats } from './hooks/useExpenseStats';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Filter from './components/Filter';
import Summary from './components/Summary';
import Chart from './components/Chart';
import { Wallet } from 'lucide-react';

function Dashboard() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { monthlyTotal, overallTotal, categoryBreakdown, categoryCounts, filteredExpenses } =
    useExpenseStats(activeFilter);

  return (
    <div className="min-h-screen bg-dark-900 font-sans text-dark-50">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-dark-600/40 bg-dark-900/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-primary/15">
            <Wallet className="h-5 w-5 text-accent-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-dark-50">Expense Tracker</h1>
            <p className="text-xs text-dark-300">Track, filter, and visualize your spending</p>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Left Column — Form + Filter + List */}
          <div className="flex flex-col gap-5">
            <ExpenseForm />
            <Filter activeFilter={activeFilter} setActiveFilter={setActiveFilter} categoryCounts={categoryCounts} />
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-dark-100">
                  Expenses
                  <span className="ml-2 text-xs font-normal text-dark-300">({filteredExpenses.length})</span>
                </h2>
              </div>
              <ExpenseList filteredExpenses={filteredExpenses} />
            </div>
          </div>

          {/* Right Column — Summary + Chart */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-[73px] lg:self-start">
            <Summary monthlyTotal={monthlyTotal} overallTotal={overallTotal} categoryBreakdown={categoryBreakdown} />
            <Chart categoryBreakdown={categoryBreakdown} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-600/30 py-6 text-center text-xs text-dark-400">
        Built with React, Tailwind CSS & Recharts
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <Dashboard />
    </ExpenseProvider>
  );
}
