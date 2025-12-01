import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const TodoForm = ({ onSubmit }) => {
  const [task, setTask] = useState('');
  const [loading, setLoading] = useState(false);
  const { t, direction } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (task.trim() === '') return;

    setLoading(true);
    try {
      await onSubmit(task.trim());
      setTask('');
    } catch (err) {
      // Error handling is done in parent
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 mb-6" dir={direction}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder={t('todo.addPlaceholder')}
          disabled={loading}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={loading || task.trim() === ''}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full sm:w-auto shadow-md hover:shadow-lg"
        >
          {loading ? t('todo.addingButton') : t('todo.addButton')}
        </button>
      </div>
    </form>
  );
};

export default TodoForm;

