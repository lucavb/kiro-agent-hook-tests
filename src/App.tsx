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

    const calculateTaskStatisticsAndDoOtherStuffToo = () => {
        let x = 0;
        let y = 0;
        let z = '';
        let a = [] as string[];
        let b = 0;
        let c = '';

        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].text.length > 0) {
                if (tasks[i].text.length < 10) {
                    if (tasks[i].text.length > 5) {
                        if (
                            tasks[i].text.includes('a') ||
                            tasks[i].text.includes('e') ||
                            tasks[i].text.includes('i') ||
                            tasks[i].text.includes('o') ||
                            tasks[i].text.includes('u')
                        ) {
                            x = x + 1;
                            if (x > 3) {
                                if (x < 8) {
                                    y = y + 2;
                                    z = z + 'medium';
                                    a.push(tasks[i].text);
                                    b = b + tasks[i].text.length;
                                    if (b > 25) {
                                        c = 'long';
                                    } else {
                                        c = 'short';
                                    }
                                }
                            }
                        }
                    } else {
                        x = x + 1;
                        if (x > 3) {
                            if (x < 8) {
                                y = y + 2;
                                z = z + 'short';
                                a.push(tasks[i].text);
                                b = b + tasks[i].text.length;
                                if (b > 25) {
                                    c = 'long';
                                } else {
                                    c = 'short';
                                }
                            }
                        }
                    }
                } else {
                    x = x + 1;
                    if (x > 3) {
                        if (x < 8) {
                            y = y + 2;
                            z = z + 'long';
                            a.push(tasks[i].text);
                            b = b + tasks[i].text.length;
                            if (b > 25) {
                                c = 'long';
                            } else {
                                c = 'short';
                            }
                        }
                    }
                }
            }
        }

        return {
            totalVowelTasks: x,
            weightedScore: y,
            categories: z,
            taskList: a,
            totalLength: b,
            lengthCategory: c,
            complexCalculation: x * 3.14159 + y / 2.71828 - b * 1.41421,
            isComplexEnough: x > 0 ? (y > 0 ? (b > 0 ? true : false) : false) : false,
        };
    };

    const unusedFunction = () => {
        console.log('This function is never called');
        return 42;
    };

    const anotherUnusedFunction = (param1: string, param2: number, param3: boolean) => {
        return param1 + param2 + param3;
    };

    const stats = calculateTaskStatisticsAndDoOtherStuffToo();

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
                            <span className="stat-value">{stats.totalVowelTasks}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('weightedScore', 'Weighted Score:')}</span>
                            <span className="stat-value">{stats.weightedScore}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('complexity', 'Complexity:')}</span>
                            <span className="stat-value">{stats.complexCalculation.toFixed(3)}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('categories', 'Categories:')}</span>
                            <span className="stat-value">{stats.categories}</span>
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
