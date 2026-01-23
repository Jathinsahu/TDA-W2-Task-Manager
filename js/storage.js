/**
 * LocalStorage management for tasks
 */

const STORAGE_KEY = 'task-manager-tasks';
const THEME_KEY = 'task-manager-theme';

const storage = {
    /**
     * Get all tasks from localStorage
     * @returns {Array} Array of task objects
     */
    getTasks() {
        const tasks = localStorage.getItem(STORAGE_KEY);
        return tasks ? JSON.parse(tasks) : [];
    },

    /**
     * Save tasks array to localStorage
     * @param {Array} tasks 
     */
    saveTasks(tasks) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    },

    /**
     * Get the saved theme preference
     * @returns {string} 'dark' or 'light'
     */
    getTheme() {
        return localStorage.getItem(THEME_KEY) || 'light';
    },

    /**
     * Save theme preference
     * @param {string} theme 
     */
    setTheme(theme) {
        localStorage.setItem(THEME_KEY, theme);
    },

    /**
     * Export data as a JSON string
     * @returns {string}
     */
    exportData() {
        const data = {
            tasks: this.getTasks(),
            exportedAt: new Date().toISOString()
        };
        return JSON.stringify(data, null, 2);
    },

    /**
     * Import data from JSON string
     * @param {string} jsonString 
     */
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (data && Array.isArray(data.tasks)) {
                this.saveTasks(data.tasks);
                return true;
            }
        } catch (e) {
            console.error('Failed to import data:', e);
        }
        return false;
    }
};
