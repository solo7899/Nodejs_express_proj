import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const TodoItem = ({ todo, isEditing, onEdit, onCancel, onUpdate, onDelete, onToggleComplete }) => {
  const [editTask, setEditTask] = useState(todo.task);
  const [loading, setLoading] = useState(false);
  const { t, direction } = useLanguage();

  const handleSave = async () => {
    if (editTask.trim() === '') return;
    if (editTask.trim() === todo.task) {
      onCancel();
      return;
    }
    setLoading(true);
    try {
      await onUpdate(todo._id, { task: editTask.trim() });
    } catch (err) {
      // Error handling is done in parent
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditTask(todo.task);
      onCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-4 bg-gray-50 rounded-lg border-2 border-blue-500" dir={direction}>
        <input
          type="text"
          value={editTask}
          onChange={(e) => setEditTask(e.target.value)}
          onKeyDown={handleKeyPress}
          autoFocus
          disabled={loading}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={loading || editTask.trim() === ''}
            className="flex-1 sm:flex-initial px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? t('todo.savingButton') : t('todo.saveButton')}
          </button>
          <button
            onClick={() => {
              setEditTask(todo.task);
              onCancel();
            }}
            disabled={loading}
            className="flex-1 sm:flex-initial px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 transition-colors"
          >
            {t('todo.cancelButton')}
          </button>
        </div>
      </div>
    );
  }

  return (
      <div
        className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-lg border transition-all ${
          todo.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 hover:border-blue-300'
        }`}
        dir={direction}
      >
      <div className="flex items-center gap-3 flex-1 w-full sm:w-auto">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo._id, todo.completed)}
          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer flex-shrink-0"
        />
        <div
          className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'} cursor-pointer`}
          onDoubleClick={onEdit}
          title={t('todo.doubleClickHint')}
        >
          {todo.task}
        </div>
      </div>
      <div className="flex gap-2 w-full sm:w-auto">
        <button
          onClick={onEdit}
          className="px-3 py-1 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors flex-1 sm:flex-initial"
        >
          {t('todo.edit')}
        </button>
        <button
          onClick={() => {
            if (window.confirm(t('todo.deleteConfirm'))) {
              onDelete(todo._id);
            }
          }}
          className="px-3 py-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors flex-1 sm:flex-initial"
        >
          {t('todo.delete')}
        </button>
      </div>
    </div>
  );
};

export default TodoItem;

