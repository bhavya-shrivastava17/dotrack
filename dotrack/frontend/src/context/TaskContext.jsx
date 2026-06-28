import React, { createContext, useContext, useState, useCallback } from 'react';
import { taskAPI } from '../utils/api';
import toast from 'react-hot-toast';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    sort: 'createdAt',
    order: 'desc',
    search: '',
  });

  const fetchTasks = useCallback(async (params = filters) => {
    setLoading(true);
    try {
      const cleanParams = {};
      Object.entries(params).forEach(([k, v]) => { if (v && v !== 'all') cleanParams[k] = v; });
      const res = await taskAPI.getAll(cleanParams);
      setTasks(res.data.data);
      setStats(res.data.stats);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createTask = async (data) => {
    try {
      const res = await taskAPI.create(data);
      toast.success('Task created!');
      await fetchTasks();
      return res.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
      throw err;
    }
  };

  const updateTask = async (id, data) => {
    try {
      const res = await taskAPI.update(id, data);
      toast.success('Task updated!');
      await fetchTasks();
      return res.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
      throw err;
    }
  };

  const updateStatus = async (id, status) => {
    // Optimistic update
    setTasks(prev => prev.map(t => t._id === id ? { ...t, status } : t));
    try {
      await taskAPI.updateStatus(id, status);
      await fetchTasks();
    } catch (err) {
      toast.error('Failed to update status');
      await fetchTasks(); // revert
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskAPI.delete(id);
      toast.success('Task deleted');
      await fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete task');
      throw err;
    }
  };

  const updateFilters = (newFilters) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    fetchTasks(updated);
  };

  return (
    <TaskContext.Provider value={{
      tasks, stats, loading, filters,
      fetchTasks, createTask, updateTask, updateStatus, deleteTask, updateFilters
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
};
