import { useState, useEffect } from 'react';
import { ExpenseCard } from './components/ExpenseCard';

const STORAGE_KEY = 'my_personal_expenses_js_v1';

const FILTER_TABS = ['ALL', 'Food', 'Travel', 'Bills', 'Shopping', 'Other'];

export function App() {
  // 1. Load saved expenses from localStorage on initial render
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 2. Controlled form states
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [error, setError] = useState('');
  const [budget, setBudget] = useState(() => {
  try {
    const savedBudget = Number(
      window.localStorage.getItem('my_personal_budget_v1')
    );
    return savedBudget > 0 ? savedBudget : 10000;
  } catch {
    return 10000;
  }
});

  // 3. Filter & selected item states
  const [activeTab, setActiveTab] = useState('ALL');
  const [selectedExpense, setSelectedExpense] = useState(null);

  // 4. Sync expenses to localStorage whenever they update
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
  window.localStorage.setItem('my_personal_budget_v1', String(budget));
}, [budget]);

  // 5. Form submission & validation
  const handleAddExpense = (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (title.trim().length < 2) {
      setError('Please enter a valid expense name (at least 2 characters).');
      return;
    }
    if (!amount.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('Please enter an amount greater than ₹0.');
      return;
    }

    const newItem = {
      id: `exp-${Date.now()}`,
      title: title.trim(),
      amount: numericAmount,
      category,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    };

    setExpenses((prev) => [newItem, ...prev]);
    setTitle('');
    setAmount('');
    setCategory('Food');
    setError('');
  };

  // 6. Delete handler using stopPropagation so card click doesn't fire
  const handleDelete = (e, id) => {
    e.stopPropagation();
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    if (selectedExpense && selectedExpense.id === id) {
      setSelectedExpense(null);
    }
  };

  const filteredExpenses = expenses.filter(
    (item) => activeTab === 'ALL' || item.category === activeTab
  );

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remainingBudget = budget - totalSpent;

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header & Budget Summary */}
      <header
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
          color: '#ffffff',
          padding: '24px',
          borderRadius: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800 }}>💸 ExpenseFlow</h1>
          <p style={{ fontSize: '13px', color: '#93c5fd', marginTop: '4px' }}>
            Track daily spending • Automatically saved in your browser
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label htmlFor="budget" style={{ fontSize: '12px', color: '#cbd5e1' }}>
             Total amount (₹)
            </label>
           <input
             id="budget"
             type="number"
             min="1"
             value={budget || ''}
             onChange={(e) => {
              const value = Number(e.target.value);
             setBudget(value > 0 ? value : 0);
             }}
              style={{ width: '150px', padding: '8px', borderRadius: '8px' }}
           />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px 16px', borderRadius: '12px' }}>
            <div style={{ fontSize: '11px', color: '#cbd5e1' }}>Total Spent</div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#fbbf24' }}>
              ₹{totalSpent.toLocaleString('en-IN')}
            </div>
          </div>

          <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '10px 16px', borderRadius: '12px' }}>
            <div style={{ fontSize: '11px', color: '#cbd5e1' }}>Remaining</div>
            <div
              style={{
                fontSize: '20px',
                fontWeight: 800,
                color: remainingBudget >= 0 ? '#4ade80' : '#f87171'
              }}
            >
              ₹{remainingBudget.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </header>

      {/* Add Expense Form */}
      <form
        onSubmit={handleAddExpense}
        style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          <input
            type="text"
            placeholder="Expense title (e.g. Groceries)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }}
          />

          <input
            type="number"
            placeholder="Amount in ₹ (e.g. 450)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', backgroundColor: '#fff' }}
          >
            <option value="Food">🍔 Food</option>
            <option value="Travel">🚕 Travel</option>
            <option value="Bills">⚡ Bills</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Other">📦 Other</option>
          </select>

          <button
            type="submit"
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            + Add Expense
          </button>
        </div>

        {error && (
          <div style={{ color: '#dc2626', fontSize: '13px', fontWeight: 600 }}>
            ❌ {error}
          </div>
        )}
      </form>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid #cbd5e1',
              backgroundColor: activeTab === tab ? '#0f172a' : '#ffffff',
              color: activeTab === tab ? '#ffffff' : '#334155',
              fontWeight: 700,
              fontSize: '12.5px',
              cursor: 'pointer'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Selected Expense Details Bar */}
      {selectedExpense && (
        <div
          style={{
            backgroundColor: '#dbeafe',
            border: '1px solid #93c5fd',
            padding: '10px 16px',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '13.5px',
            color: '#1e3a8a'
          }}
        >
          <span>
            <strong>Selected:</strong> {selectedExpense.title} — ₹{selectedExpense.amount} ({selectedExpense.category}, {selectedExpense.date})
          </span>
          <button
            type="button"
            onClick={() => setSelectedExpense(null)}
            style={{ background: 'none', border: 'none', color: '#1d4ed8', fontWeight: 700, cursor: 'pointer' }}
          >
            Close ✕
          </button>
        </div>
      )}

      {/* Expense List or Empty State */}
      {filteredExpenses.length === 0 ? (
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '2px dashed #cbd5e1',
            borderRadius: '14px',
            padding: '36px 20px',
            textAlign: 'center',
            color: '#64748b'
          }}
        >
          No expenses found under <strong>{activeTab}</strong>. Add your first expense above!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredExpenses.map((item) => (
            <ExpenseCard
              key={item.id}
              expense={item}
              isSelected={selectedExpense?.id === item.id}
              onSelect={(exp) => setSelectedExpense(exp)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;