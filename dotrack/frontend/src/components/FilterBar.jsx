import React from 'react';
import { useTaskContext } from '../context/TaskContext';

const FilterBar = () => {
  const { filters, updateFilters } = useTaskContext();

  const inputStyle = {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 'var(--radius-md)',
    padding: '8px 12px',
    fontSize: 13,
    outline: 'none',
    transition: 'all 200ms',
    width: 'auto',
  };

  return (
    <div style={{
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap',
      alignItems: 'center',
      padding: '16px 0',
    }}>
      {/* Search */}
      <div style={{ position: 'relative', flex: '1', minWidth: 180 }}>
        <span style={{
          position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
          color: 'var(--text-muted)', fontSize: 14, pointerEvents: 'none',
        }}>🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={e => updateFilters({ search: e.target.value })}
          style={{ ...inputStyle, paddingLeft: 30, width: '100%' }}
        />
      </div>

      {/* Status filter */}
      <select
        value={filters.status}
        onChange={e => updateFilters({ status: e.target.value })}
        style={inputStyle}
      >
        <option value="all">All Status</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      {/* Priority filter */}
      <select
        value={filters.priority}
        onChange={e => updateFilters({ priority: e.target.value })}
        style={inputStyle}
      >
        <option value="all">All Priority</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      {/* Sort */}
      <select
        value={filters.sort}
        onChange={e => updateFilters({ sort: e.target.value })}
        style={inputStyle}
      >
        <option value="createdAt">Sort: Newest</option>
        <option value="dueDate">Sort: Due Date</option>
        <option value="priority">Sort: Priority</option>
        <option value="title">Sort: Title</option>
      </select>

      {/* Order toggle */}
      <button
        onClick={() => updateFilters({ order: filters.order === 'asc' ? 'desc' : 'asc' })}
        style={{
          ...inputStyle,
          cursor: 'pointer',
          padding: '8px 12px',
          display: 'flex', alignItems: 'center', gap: 4,
        }}
        title={filters.order === 'asc' ? 'Ascending' : 'Descending'}
      >
        {filters.order === 'asc' ? '↑ Asc' : '↓ Desc'}
      </button>
    </div>
  );
};

export default FilterBar;
