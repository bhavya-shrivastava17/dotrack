import React from 'react';
import { useTaskContext } from '../context/TaskContext';

const Header = ({ onNewTask }) => {
  const { stats } = useTaskContext();

  return (
    <header style={{
      background: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(12px)',
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        gap: 16,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34,
            background: 'var(--accent)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18,
            boxShadow: 'var(--shadow-glow)',
          }}>
            ✓
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: '-0.3px',
            color: 'var(--text-primary)',
          }}>
            Do<span style={{ color: 'var(--accent)' }}>Track</span>
          </span>
        </div>

        {/* Stats pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { label: 'Total', value: stats.total, color: 'var(--text-secondary)' },
            { label: 'To Do', value: stats.todo, color: '#8b95a9' },
            { label: 'In Progress', value: stats.inProgress, color: 'var(--warning)' },
            { label: 'Done', value: stats.completed, color: 'var(--success)' },
          ].map(s => (
            <div key={s.label} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px',
              background: 'var(--bg-card)',
              borderRadius: 20,
              border: '1px solid var(--border)',
              fontSize: 12,
            }}>
              <span style={{ color: s.color, fontWeight: 700 }}>{s.value}</span>
              <span style={{ color: 'var(--text-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* New Task button */}
        <button
          onClick={onNewTask}
          style={{
            background: 'var(--accent)',
            color: '#fff',
            padding: '9px 18px',
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
            fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 6,
            whiteSpace: 'nowrap',
            boxShadow: 'var(--shadow-glow)',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>+</span> New Task
        </button>
      </div>
    </header>
  );
};

export default Header;
