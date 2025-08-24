import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css';

interface Task {
    id: number;
    text: string;
}

type TaskCategory = 'short' | 'medium' | 'long';

interface TaskStatistics {
    totalVowelTasks: number;
    averageLength: number;
    categories: string;
    complexityScore: number;
    taskBreakdown: Record<TaskCategory, number>;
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

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTask();
        }
    };

    const analyzeTaskContent = (taskText: string): boolean => {
        const vowelRegex = /[aeiou]/i;
        return vowelRegex.test(taskText);
    };

    const categorizeTaskLength = (length: number): TaskCategory => {
        if (length <= 5) return 'short';
        if (length <= 15) return 'medium';
        return 'long';
    };

    const calculateTaskStatistics = (): TaskStatistics => {
        if (tasks.length === 0) {
            return {
                totalVowelTasks: 0,
                averageLength: 0,
                categories: '',
                complexityScore: 0,
                taskBreakdown: { short: 0, medium: 0, long: 0 },
            };
        }

        const stats = tasks.reduce(
            (acc, task) => {
                const length = task.text.length;
                const category = categorizeTaskLength(length);

                acc.totalChars += length;
                acc.taskBreakdown[category]++;

                if (analyzeTaskContent(task.text)) {
                    acc.vowelTaskCount++;
                }

                return acc;
            },
            {
                totalChars: 0,
                vowelTaskCount: 0,
                taskBreakdown: { short: 0, medium: 0, long: 0 },
            }
        );

        const averageLength = stats.totalChars / tasks.length;
        const complexityScore = stats.vowelTaskCount * 1.5 + averageLength * 0.8 + tasks.length * 0.3;

        const activeCategories = Object.entries(stats.taskBreakdown)
            .filter(([, count]) => count > 0)
            .map(([category]) => category)
            .join(' ');

        return {
            totalVowelTasks: stats.vowelTaskCount,
            averageLength: Math.round(averageLength * 100) / 100,
            categories: activeCategories,
            complexityScore: Math.round(complexityScore * 100) / 100,
            taskBreakdown: stats.taskBreakdown,
        };
    };

    const rawStats = useMemo(() => calculateTaskStatistics(), [tasks]);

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
                        onKeyDown={handleKeyDown}
                        placeholder={t('taskPlaceholder')}
                        className="task-input"
                    />
                    <button onClick={addTask} className="add-button">
                        {t('addTask')}
                    </button>
                </div>

                <div className="task-count">{t('taskCount', { count: tasks.length })}</div>

                <div className="task-stats">
                    <h3>{t('taskStats', 'Task Statistics')}</h3>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <span className="stat-label">{t('vowelTasks', 'Vowel Tasks:')}</span>
                            <span className="stat-value">{rawStats.totalVowelTasks}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('avgLength', 'Avg Length:')}</span>
                            <span className="stat-value">{rawStats.averageLength}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('complexity', 'Complexity:')}</span>
                            <span className="stat-value">{rawStats.complexityScore}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('categories', 'Categories:')}</span>
                            <span className="stat-value">{rawStats.categories}</span>
                        </div>
                    </div>
                </div>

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
