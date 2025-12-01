import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { todoAPI } from '../services/api';
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';
import { useLanguage } from '../context/LanguageContext';

const TodoList = () => {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const { t, direction } = useLanguage();
  const isRTL = direction === 'rtl';
  const dismissMarginClass = isRTL ? 'mr-4' : 'ml-4';

  useEffect(() => {
    fetchTodos();
  }, []);

  // Auto-clear error after 5 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await todoAPI.getAll();
      setTodos(response.todos || []);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to load todos. Please check your connection.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (task) => {
    try {
      const response = await todoAPI.create(task);
      setTodos([...todos, response.todo]);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create todo';
      setError(errorMessage);
      throw err;
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      const response = await todoAPI.update(id, updates);
      setTodos(todos.map(todo => todo._id === id ? response.todo : todo));
      setEditingId(null);
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update todo';
      setError(errorMessage);
      throw err;
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await todoAPI.delete(id);
      setTodos(todos.filter(todo => todo._id !== id));
      setError('');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete todo';
      setError(errorMessage);
    }
  };

  const handleToggleComplete = async (id, completed) => {
    await handleUpdateTodo(id, { completed: !completed });
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="min-h-screen py-8 px-4" dir={direction}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('todo.heading')}</h1>
              <p className="text-sm text-gray-600 mt-1">{t('todo.welcome', { username: user?.username || '' })}</p>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
            >
              {t('todo.logout')}
            </button>
          </div>
          {totalCount > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                {t('todo.progress', { completed: completedCount, total: totalCount })}
              </p>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex justify-between items-center">
            <span>{error}</span>
            <button
              onClick={() => setError('')}
              className={`${dismissMarginClass} text-red-700 hover:text-red-900 font-bold`}
              aria-label={t('common.dismiss')}
            >
              ×
            </button>
          </div>
        )}

        {/* Add Todo Form */}
        <TodoForm onSubmit={handleAddTodo} />

        {/* Filter Buttons */}
        {totalCount > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-4 mb-6">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t('todo.filterAll', { count: totalCount })}
              </button>
              <button
                onClick={() => setFilter('active')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  filter === 'active'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t('todo.filterActive', { count: totalCount - completedCount })}
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  filter === 'completed'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {t('todo.filterCompleted', { count: completedCount })}
              </button>
            </div>
          </div>
        )}

        {/* Todo List */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                {filter === 'all'
                  ? t('todo.emptyAll')
                  : filter === 'active'
                  ? t('todo.emptyActive')
                  : t('todo.emptyCompleted')}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  isEditing={editingId === todo._id}
                  onEdit={() => setEditingId(todo._id)}
                  onCancel={() => setEditingId(null)}
                  onUpdate={handleUpdateTodo}
                  onDelete={handleDeleteTodo}
                  onToggleComplete={handleToggleComplete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoList;

