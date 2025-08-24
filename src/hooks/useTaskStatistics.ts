import { useState, useEffect, useMemo } from 'react';
import { Task, Statistics } from '../types';

export const useTaskStatistics = (tasks: Task[], sessionStart: Date) => {
    const [tasksAdded, setTasksAdded] = useState(0);
    const [tasksDeleted, setTasksDeleted] = useState(0);
    const [languageSwitches, setLanguageSwitches] = useState(0);
    const [sessionDuration, setSessionDuration] = useState(0);

    // Update session duration every second
    useEffect(() => {
        const interval = setInterval(() => {
            setSessionDuration(Math.floor((Date.now() - sessionStart.getTime()) / 1000));
        }, 1000);

        return () => clearInterval(interval);
    }, [sessionStart]);

    const statistics = useMemo((): Statistics => {
        const taskTexts = tasks.map((task) => task.text);
        const taskLengths = taskTexts.map((text) => text.length);

        return {
            totalTasks: tasks.length,
            tasksAdded,
            tasksDeleted,
            averageTaskLength:
                taskLengths.length > 0
                    ? Math.round(taskLengths.reduce((sum, length) => sum + length, 0) / taskLengths.length)
                    : 0,
            longestTask: taskTexts.reduce(
                (longest, current) => (current.length > longest.length ? current : longest),
                '',
            ),
            shortestTask:
                taskTexts.length > 0
                    ? taskTexts.reduce(
                          (shortest, current) => (current.length < shortest.length ? current : shortest),
                          taskTexts[0],
                      )
                    : '',
            sessionDuration,
            languageSwitches,
        };
    }, [tasks, tasksAdded, tasksDeleted, sessionDuration, languageSwitches]);

    const incrementTasksAdded = () => setTasksAdded((prev) => prev + 1);
    const incrementTasksDeleted = () => setTasksDeleted((prev) => prev + 1);
    const incrementLanguageSwitches = () => setLanguageSwitches((prev) => prev + 1);

    return {
        statistics,
        incrementTasksAdded,
        incrementTasksDeleted,
        incrementLanguageSwitches,
    };
};
