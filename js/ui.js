/**
 * UI Manipulation logic
 */

const ui = {
    // DOM Elements
    elements: {
        taskForm: document.getElementById('task-form'),
        taskInput: document.getElementById('task-input'),
        taskList: document.getElementById('task-list'),
        statsTotal: document.getElementById('stats-total'),
        statsActive: document.getElementById('stats-active'),
        statsCompleted: document.getElementById('stats-completed'),
        themeToggle: document.getElementById('theme-toggle'),
        filterButtons: document.querySelectorAll('.filter-btn'),
        clearCompletedBtn: document.getElementById('clear-completed')
    },

    /**
     * Render the entire task list
     * @param {Array} tasks 
     * @param {string} filter 
     */
    renderTasks(tasks, filter = 'all') {
        this.elements.taskList.innerHTML = '';

        const filteredTasks = tasks.filter(task => {
            if (filter === 'active') return !task.completed;
            if (filter === 'completed') return task.completed;
            return true;
        });

        if (filteredTasks.length === 0) {
            this.elements.taskList.innerHTML = `<div class="empty-state">No tasks found</div>`;
            return;
        }

        filteredTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            this.elements.taskList.appendChild(taskElement);
        });
    },

    /**
     * Create a single task list item
     * @param {Object} task 
     * @returns {HTMLElement}
     */
    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.setAttribute('data-id', task.id);
        li.setAttribute('draggable', 'true');

        li.innerHTML = `
            <div class="drag-handle" title="Drag to reorder">⠿</div>
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <div class="task-content">
                <div class="task-text">${this.escapeHTML(task.text)}</div>
                <div class="task-meta">${formatDate(task.createdAt)}</div>
            </div>
            <div class="task-actions">
                <button class="action-btn edit-btn" title="Edit task">✎</button>
                <button class="action-btn delete-btn" title="Delete task">✖</button>
            </div>
        `;

        return li;
    },

    /**
     * Update the statistics display
     * @param {Array} tasks 
     */
    updateStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;

        this.elements.statsTotal.textContent = total;
        this.elements.statsActive.textContent = active;
        this.elements.statsCompleted.textContent = completed;
    },

    /**
     * Switch active filter button style
     * @param {string} filter 
     */
    setActiveFilter(filter) {
        this.elements.filterButtons.forEach(btn => {
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    },

    /**
     * Helper to escape HTML and prevent XSS
     */
    escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    /**
     * Update the theme UI (icon)
     * @param {string} theme 
     */
    updateThemeUI(theme) {
        this.elements.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
        document.documentElement.setAttribute('data-theme', theme);
    }
};
