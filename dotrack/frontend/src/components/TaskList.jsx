import React from 'react';
import { useTaskContext } from '../context/TaskContext';
import TaskCard from './TaskCard';

const EmptyState = ({ onNewTask }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 20px',
    textAlign: 'center',
    color: 'var(--text-muted)',
  }}>
    <div style={{ fontSize: 56, marginBottom: 16 }}>📋</div>
    <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
      No tasks yet
    </h3>
    <p style={{ fontSize: 14, marginBottom: 24, maxWidth: 280, lineHeight: 1.6 }}>
      Create your first task to start tracking your work.
    </p>
    <button
      onClick={onNewTask}
      style={{
        padding: '10px 24px',
        background: 'var(--accent)',
        color: '#fff',
        borderRadius: 'var(--radius-md)',
        fontSize: 14,
        fontWeight: 600,
        boxShadow: 'var(--shadow-glow)',
      }}
    >
      + Create Task
    </button>
  </div>
);

const LoadingState = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
    {[1, 2, 3, 4, 5, 6].map(i => (
      <div key={i} style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '18px 20px',
        animation: 'pulse 1.5s ease-in-out infinite',
      }}>
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
        <div style={{ height: 12, background: 'var(--border)', borderRadius: 4, marginBottom: 10, width: '60%' }} />
        <div style={{ height: 18, background: 'var(--border)', borderRadius: 4, marginBottom: 8, width: '85%' }} />
        <div style={{ height: 14, background: 'var(--border)', borderRadius: 4, width: '70%' }} />
      </div>
    ))}
  </div>
);

const TaskList = ({ onEdit, onNewTask }) => {
  const { tasks, loading } = useTaskContext();

  if (loading) return <LoadingState />;
  if (!tasks.length) return <EmptyState onNewTask={onNewTask} />;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: 14,
    }}>
      {tasks.map(task => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default TaskList;
