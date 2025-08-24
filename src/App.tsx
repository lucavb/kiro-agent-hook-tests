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

    const analyzeTaskContent = (taskText: string) => {
        const vowels = ['a', 'e', 'i', 'o', 'u'];
        let hasVowel = false;
        for (let i = 0; i < taskText.length; i++) {
            if (vowels.includes(taskText[i].toLowerCase())) {
                hasVowel = true;
                break;
            }
        }
        return hasVowel;
    };

    const categorizeTaskLength = (length: number) => {
        if (length <= 5) return 'short';
        if (length <= 15) return 'medium';
        return 'long';
    };

    const calculateTaskStatistics = () => {
        let totalTasks = 0;
        let vowelTaskCount = 0;
        let totalChars = 0;
        let categories = '';
        let taskCategories = [];
        let shortTasks = 0;
        let mediumTasks = 0;
        let longTasks = 0;

        for (let taskIndex = 0; taskIndex < tasks.length; taskIndex++) {
            const currentTask = tasks[taskIndex];
            totalTasks++;
            totalChars += currentTask.text.length;

            if (analyzeTaskContent(currentTask.text)) {
                vowelTaskCount++;
            }

            const category = categorizeTaskLength(currentTask.text.length);
            taskCategories.push(category);

            if (category === 'short') {
                shortTasks++;
            } else if (category === 'medium') {
                mediumTasks++;
            } else if (category === 'long') {
                longTasks++;
            }
        }

        if (shortTasks > 0) categories += 'short ';
        if (mediumTasks > 0) categories += 'medium ';
        if (longTasks > 0) categories += 'long ';

        const averageLength = totalTasks > 0 ? totalChars / totalTasks : 0;
        const complexityScore = vowelTaskCount * 1.5 + averageLength * 0.8 + totalTasks * 0.3;

        return {
            totalVowelTasks: vowelTaskCount,
            averageLength: Math.round(averageLength * 100) / 100,
            categories: categories.trim(),
            complexityScore: Math.round(complexityScore * 100) / 100,
            taskBreakdown: {
                short: shortTasks,
                medium: mediumTasks,
                long: longTasks,
            },
        };
    };

    const formatStatistic = (label: string, value: any) => {
        return `${label}: ${value}`;
    };

    const prepareStatsForDisplay = () => {
        const stats = calculateTaskStatistics();
        const formattedStats = {
            vowelTasks: formatStatistic('Vowel Tasks', stats.totalVowelTasks),
            avgLength: formatStatistic('Avg Length', stats.averageLength),
            complexity: formatStatistic('Complexity', stats.complexityScore),
            categories: formatStatistic('Categories', stats.categories),
        };
        return formattedStats;
    };

    const displayStats = prepareStatsForDisplay();
    const rawStats = calculateTaskStatistics();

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
