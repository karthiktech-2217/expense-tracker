const CATEGORY_BADGES = {
  Food: { icon: '🍔', bg: '#fef3c7', color: '#b45309' },
  Travel: { icon: '🚕', bg: '#e0f2fe', color: '#0369a1' },
  Bills: { icon: '⚡', bg: '#fee2e2', color: '#b91c1c' },
  Shopping: { icon: '🛍️', bg: '#f3e8ff', color: '#7e22ce' },
  Other: { icon: '📦', bg: '#e2e8f0', color: '#334155' }
};

export function ExpenseCard({ expense, isSelected, onSelect, onDelete }) {
  const badge = CATEGORY_BADGES[expense.category] || CATEGORY_BADGES.Other;

  return (
    <div
      onClick={() => onSelect(expense)}
      style={{
        backgroundColor: isSelected ? '#eff6ff' : '#ffffff',
        border: `1.5px solid ${isSelected ? '#2563eb' : '#e2e8f0'}`,
        borderRadius: '12px',
        padding: '14px 16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '12px',
        cursor: 'pointer',
        boxShadow: '0 2px 6px rgba(15, 23, 42, 0.03)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            backgroundColor: badge.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px'
          }}
        >
          {badge.icon}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#0f172a' }}>
            {expense.title}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '3px' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
                backgroundColor: badge.bg,
                color: badge.color
              }}
            >
              {expense.category}
            </span>
            <span style={{ fontSize: '12px', color: '#64748b' }}>{expense.date}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <span style={{ fontWeight: 800, fontSize: '16px', color: '#0f172a' }}>
          ₹{expense.amount.toLocaleString('en-IN')}
        </span>
        <button
          type="button"
          onClick={(e) => onDelete(e, expense.id)}
          style={{
            padding: '6px 10px',
            borderRadius: '8px',
            border: '1px solid #fecaca',
            backgroundColor: '#fef2f2',
            color: '#dc2626',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}