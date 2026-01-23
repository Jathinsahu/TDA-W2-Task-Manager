/**
 * Utility functions for the Task Manager application
 */

// Generate a unique ID using the current timestamp
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2, 5);

// Format date to a readable string
const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

// Simple debounce function to limit how often a function can fire
const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(null, args);
        }, delay);
    };
};
