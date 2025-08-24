import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './components/LanguageSelector';
import { Statistics } from './components/Statistics';
import { useTaskStatistics } from './hooks/useTaskStatistics';
import { Task } from './types';
import './App.css';

function App() {
    const { t } = useTranslation();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState('');
    const [nextId, setNextId] = useState(1);
    const [showStats, setShowStats] = useState(false);
    const [sessionStart] = useState(new Date());

    const { statistics, incrementTasksAdded, incrementTasksDeleted, incrementLanguageSwitches } = useTaskStatistics(
        tasks,
        sessionStart,
    );

    const addTask = useCallback(() => {
        const trimmedTask = newTask.trim();
        if (trimmedTask) {
            const newTaskObj: Task = {
                id: nextId,
                text: trimmedTask,
                createdAt: new Date(),
            };
            setTasks((prevTasks) => [...prevTasks, newTaskObj]);
            setNewTask('');
            setNextId((prevId) => prevId + 1);
            incrementTasksAdded();
        }
    }, [newTask, nextId, incrementTasksAdded]);

    const deleteTask = useCallback(
        (id: number) => {
            setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
            incrementTasksDeleted();
        },
        [incrementTasksDeleted],
    );

    const toggleStats = useCallback(() => {
        setShowStats((prev) => !prev);
    }, []);

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter') {
                addTask();
            }
        },
        [addTask],
    );

    return (
        <div className="app">
            <header className="app-header">
                <h1>{t('appTitle')}</h1>
                <LanguageSelector onLanguageChange={incrementLanguageSwitches} />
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
                        aria-label={t('taskPlaceholder')}
                    />
                    <button onClick={addTask} className="add-button">
                        {t('addTask')}
                    </button>
                </div>

                <div className="stats-header">
                    <div className="task-count">{t('taskCount', { count: tasks.length })}</div>
                </div>

                <Statistics statistics={statistics} isVisible={showStats} onToggle={toggleStats} />

                <div className="task-list">
                    {tasks.length === 0 ? (
                        <p className="no-tasks">{t('noTasks')}</p>
                    ) : (
                        <ul>
                            {tasks.map((task) => (
                                <li key={task.id} className="task-item">
                                    <span className="task-text">{task.text}</span>
                                    <button
                                        onClick={() => deleteTask(task.id)}
                                        className="delete-button"
                                        aria-label={t('deleteTask')}
                                    >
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
