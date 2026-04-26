# 💰 Expense Tracker

A production-grade, portfolio-ready Expense Tracker built with **React**, **Tailwind CSS**, and **Recharts**. Track, filter, and visualize your daily spending with beautiful charts and category breakdowns.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

## ✨ Features

- **Add Expenses** — Title, amount, category, and date with inline form validation
- **Smart Filtering** — Category filter pills with count badges
- **Two-Step Delete** — Confirmation prompt that auto-reverts after 3 seconds
- **Dashboard Summary** — Monthly total, category breakdown with progress bars
- **Interactive Charts** — Toggle between Pie and Bar charts (Recharts)
- **Responsive Layout** — Single-column mobile, two-column desktop
- **Micro-Animations** — Slide-in rows, fade-in errors, animated charts
- **Seed Data** — Pre-populated with 8 expenses across 7 categories & 2 months

## 🏗️ Architecture

| Concern | Implementation |
|---|---|
| Global State | `useReducer` + React Context |
| Derived Data | `useExpenseStats` custom hook (`useMemo`) |
| Styling | Tailwind CSS v4 — utility classes only |
| Charts | Recharts (PieChart, BarChart) |
| Icons | Lucide React |

## 📁 Project Structure

```
src/
├── App.jsx                    # Root component with responsive layout
├── context/
│   └── ExpenseContext.jsx     # Context + reducer + seed data
├── hooks/
│   └── useExpenseStats.js     # Totals, breakdowns, filtered lists
├── components/
│   ├── ExpenseForm.jsx        # Controlled form with validation
│   ├── ExpenseList.jsx        # Filtered list + empty state
│   ├── ExpenseItem.jsx        # Single row with badge + delete
│   ├── Filter.jsx             # Category pill filter bar
│   ├── Summary.jsx            # Monthly total + breakdown
│   └── Chart.jsx              # Pie/Bar chart toggle
└── constants/
    └── categories.js          # Colors, icons, classes (single source of truth)
```

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/Expense-Tracker.git
cd Expense-Tracker

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🛠️ Tech Stack

- **React 19** — useState, useReducer, useContext, useCallback, useMemo
- **Vite 8** — Lightning-fast dev server and build tool
- **Tailwind CSS 4** — Utility-first CSS framework
- **Recharts** — Composable charting library
- **Lucide React** — Beautiful & consistent icons

## 📄 License

MIT
