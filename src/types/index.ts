export interface Task {
    id: number;
    text: string;
    createdAt: Date;
}

export interface Statistics {
    totalTasks: number;
    tasksAdded: number;
    tasksDeleted: number;
    averageTaskLength: number;
    longestTask: string;
    shortestTask: string;
    sessionDuration: number;
    languageSwitches: number;
}
