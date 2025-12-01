import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
  const { language, switchLanguage, t } = useLanguage();

  const options = [
    { code: 'en', label: t('language.english') },
    { code: 'fa', label: t('language.persian') },
  ];

  return (
    <div
      className="fixed top-4 right-4 z-50 bg-white/90 dark:bg-gray-900/90 border border-gray-200 dark:border-gray-700 rounded-full px-4 py-2 shadow-lg backdrop-blur transition-all"
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-200">
        <span>{t('language.label')}:</span>
        {options.map((option) => (
          <button
            key={option.code}
            onClick={() => switchLanguage(option.code)}
            className={`px-2 py-1 rounded-full transition-colors text-xs font-bold ${
              language === option.code
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
            }`}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSwitcher;


