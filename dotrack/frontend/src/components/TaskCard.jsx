import React, { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';

const STATUS_CONFIG = {
  'todo': { label: 'To Do', color: 'var(--text-secondary)', bg: 'rgba(139,149,169,0.12)', dot: '#8b95a9' },
  'in-progress': { label: 'In Progress', color: 'var(--warning)', bg: 'var(--warning-soft)', dot: 'var(--warning)' },
  'completed': { label: 'Completed', color: 'var(--success)', bg: 'var(--success-soft)', dot: 'var(--success)' },
};

const PRIORITY_CONFIG = {
  'low': { label: 'Low', color: 'var(--priority-low)' },
  'medium': { label: 'Medium', color: 'var(--priority-medium)' },
  'high': { label: 'High', color: 'var(--priority-high)' },
};

const TaskCard = ({ task, onEdit }) => {
  const { updateStatus, deleteTask } = useTaskContext();
  const [deleting, setDeleting] = useState(false);
  const [hovered, setHovered] = useState(false);

  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return;
    setDeleting(true);
    try { await deleteTask(task._id); } finally { setDeleting(false); }
  };

  const handleStatusCycle = () => {
    const cycle = { 'todo': 'in-progress', 'in-progress': 'completed', 'completed': 'todo' };
    updateStatus(task._id, cycle[task.status]);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: `1px solid ${hovered ? 'var(--border-focus)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '18px 20px',
        transition: 'all 200ms',
        cursor: 'default',
        position: 'relative',
        borderLeft: `3px solid ${priority.color}`,
        opacity: deleting ? 0.5 : 1,
      }}
    >
      {/* Top row: status + priority */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        {/* Status badge - clickable to cycle */}
        <button
          onClick={handleStatusCycle}
          title="Click to change status"
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '3px 10px',
            background: status.bg,
            color: status.color,
            borderRadius: 20,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.3px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            border: 'none',
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: status.dot, display: 'inline-block' }} />
          {status.label}
        </button>

        {/* Priority */}
        <span style={{
          fontSize: 11,
          fontWeight: 600,
          color: priority.color,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          {priority.label}
        </span>
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: 15,
        fontWeight: 600,
        color: task.status === 'completed' ? 'var(--text-muted)' : 'var(--text-primary)',
        textDecoration: task.status === 'completed' ? 'line-through' : 'none',
        lineHeight: 1.4,
        marginBottom: task.description ? 6 : 0,
        wordBreak: 'break-word',
      }}>
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          marginBottom: 10,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
          {task.tags.map(tag => (
            <span key={tag} style={{
              padding: '2px 8px',
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              borderRadius: 12,
              fontSize: 11,
              fontWeight: 500,
            }}>#{tag}</span>
          ))}
        </div>
      )}

      {/* Footer: due date + actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
        {task.dueDate ? (
          <span style={{
            fontSize: 12,
            color: isOverdue ? 'var(--danger)' : 'var(--text-muted)',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            {isOverdue ? '⚠️' : '📅'}
            {new Date(task.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            {isOverdue && ' (Overdue)'}
          </span>
        ) : (
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            onClick={() => onEdit(task)}
            style={{
              padding: '5px 12px',
              background: 'var(--bg-input)',
              color: 'var(--text-secondary)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 12,
              fontWeight: 500,
              border: '1px solid var(--border)',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            style={{
              padding: '5px 12px',
              background: 'var(--bg-input)',
              color: 'var(--text-muted)',
              borderRadius: 'var(--radius-sm)',
              fontSize: 12,
              fontWeight: 500,
              border: '1px solid var(--border)',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.borderColor = 'var(--danger)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            {deleting ? '...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
