import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css';

interface Task {
    id: number;
    text: string;
}

function App() {
    const { t, i18n } = useTranslation();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState('');
    const [nextId, setNextId] = useState(1);

    const addTask = () => {
        if (newTask.trim()) {
            setTasks([...tasks, { id: nextId, text: newTask.trim() }]);
            setNewTask('');
            setNextId(nextId + 1);
        }
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTask();
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>{t('appTitle')}</h1>

                <div className="language-selector">
                    <span>{t('languageSelector')} </span>
                    <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active' : ''}>
                        English
                    </button>
                    <button onClick={() => changeLanguage('de')} className={i18n.language === 'de' ? 'active' : ''}>
                        Deutsch
                    </button>
                    <button onClick={() => changeLanguage('fr')} className={i18n.language === 'fr' ? 'active' : ''}>
                        Français
                    </button>
                    <button onClick={() => changeLanguage('es')} className={i18n.language === 'es' ? 'active' : ''}>
                        Español
                    </button>
                </div>
            </header>

            <main className="main-content">
                <div className="add-task">
                    <input
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={t('taskPlaceholder')}
                        className="task-input"
                    />
                    <button onClick={addTask} className="add-button">
                        {t('addTask')}
                    </button>
                </div>

                <div className="task-count">{t('taskCount', { count: tasks.length })}</div>

                <div className="task-list">
                    {tasks.length === 0 ? (
                        <p className="no-tasks">{t('noTasks')}</p>
                    ) : (
                        <ul>
                            {tasks.map((task) => (
                                <li key={task.id} className="task-item">
                                    <span className="task-text">{task.text}</span>
                                    <button onClick={() => deleteTask(task.id)} className="delete-button">
                                        {t('deleteTask')}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;
