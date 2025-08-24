import { useTranslation } from 'react-i18next';
import { Statistics as StatisticsType } from '../types';

interface StatisticsProps {
    statistics: StatisticsType;
    isVisible: boolean;
    onToggle: () => void;
}

const formatDuration = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
        return `${hours}h ${minutes}m ${remainingSeconds}s`;
    }
    if (minutes > 0) {
        return `${minutes}m ${remainingSeconds}s`;
    }
    return `${remainingSeconds}s`;
};

export const Statistics = ({ statistics, isVisible, onToggle }: StatisticsProps) => {
    const { t } = useTranslation();

    return (
        <div className="statistics-section">
            <button onClick={onToggle} className="stats-toggle" aria-expanded={isVisible}>
                {t('toggleStats')} {isVisible ? '▼' : '▶'}
            </button>

            {isVisible && (
                <div className="statistics-panel">
                    <h3>{t('sessionStatistics')}</h3>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <span className="stat-label">{t('totalTasks')}:</span>
                            <span className="stat-value">{statistics.totalTasks}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('tasksAdded')}:</span>
                            <span className="stat-value">{statistics.tasksAdded}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('tasksDeleted')}:</span>
                            <span className="stat-value">{statistics.tasksDeleted}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('averageTaskLength')}:</span>
                            <span className="stat-value">{statistics.averageTaskLength}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('sessionDuration')}:</span>
                            <span className="stat-value">{formatDuration(statistics.sessionDuration)}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">{t('languageSwitches')}:</span>
                            <span className="stat-value">{statistics.languageSwitches}</span>
                        </div>
                        {statistics.longestTask && (
                            <div className="stat-item">
                                <span className="stat-label">{t('longestTask')}:</span>
                                <span className="stat-value" title={statistics.longestTask}>
                                    {statistics.longestTask.length > 30
                                        ? `${statistics.longestTask.substring(0, 30)}...`
                                        : statistics.longestTask}
                                </span>
                            </div>
                        )}
                        {statistics.shortestTask && (
                            <div className="stat-item">
                                <span className="stat-label">{t('shortestTask')}:</span>
                                <span className="stat-value">{statistics.shortestTask}</span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
