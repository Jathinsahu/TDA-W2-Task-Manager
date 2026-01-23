/**
 * Main Application Logic
 */

class TaskApp {
    constructor() {
        this.tasks = storage.getTasks();
        this.currentFilter = 'all';
        this.theme = storage.getTheme();

        this.init();
    }

    init() {
        // Apply saved theme
        ui.updateThemeUI(this.theme);

        // Initial render
        this.render();

        // Set up all event listeners
        this.setupEventListeners();
        this.setupDragAndDrop();
    }

    // --- Core Actions ---

    addTask(text) {
        if (!text.trim()) return;

        const newTask = {
            id: generateId(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
            order: this.tasks.length
        };

        this.tasks.push(newTask);
        this.saveAndRender();
        ui.elements.taskInput.value = '';
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveAndRender();
    }

    toggleTask(id) {
        this.tasks = this.tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        this.saveAndRender();
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        const newText = prompt('Edit your task:', task.text);
        if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim();
            this.saveAndRender();
        }
    }

    clearCompleted() {
        this.tasks = this.tasks.filter(task => !task.completed);
        this.saveAndRender();
    }

    // --- State Management ---

    saveAndRender() {
        storage.saveTasks(this.tasks);
        this.render();
    }

    render() {
        ui.renderTasks(this.tasks, this.currentFilter);
        ui.updateStats(this.tasks);
    }

    // --- Event Listeners ---

    setupEventListeners() {
        // Form Submission
        ui.elements.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask(ui.elements.taskInput.value);
        });

        // Task List Actions (Event Delegation)
        ui.elements.taskList.addEventListener('click', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (!taskItem) return;

            const id = taskItem.dataset.id;

            if (e.target.classList.contains('task-checkbox')) {
                this.toggleTask(id);
            } else if (e.target.classList.contains('delete-btn')) {
                this.deleteTask(id);
            } else if (e.target.classList.contains('edit-btn')) {
                this.editTask(id);
            }
        });

        // Double click to edit
        ui.elements.taskList.addEventListener('dblclick', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (taskItem && e.target.classList.contains('task-text')) {
                this.editTask(taskItem.dataset.id);
            }
        });

        // Filter Buttons
        ui.elements.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                ui.setActiveFilter(this.currentFilter);
                this.render();
            });
        });

        // Theme Toggle
        ui.elements.themeToggle.addEventListener('click', () => {
            this.theme = this.theme === 'light' ? 'dark' : 'light';
            storage.setTheme(this.theme);
            ui.updateThemeUI(this.theme);
        });

        // Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            // Focus input on '/' key
            if (e.key === '/' && document.activeElement !== ui.elements.taskInput) {
                e.preventDefault();
                ui.elements.taskInput.focus();
            }
        });
    }

    // --- Drag and Drop logic ---

    setupDragAndDrop() {
        let draggedItemId = null;

        ui.elements.taskList.addEventListener('dragstart', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (taskItem) {
                draggedItemId = taskItem.dataset.id;
                taskItem.classList.add('dragging');
                e.dataTransfer.effectAllowed = 'move';
            }
        });

        ui.elements.taskList.addEventListener('dragend', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (taskItem) {
                taskItem.classList.remove('dragging');
            }
        });

        ui.elements.taskList.addEventListener('dragover', (e) => {
            e.preventDefault();
            const afterElement = this.getDragAfterElement(ui.elements.taskList, e.clientY);
            const draggedItem = document.querySelector('.dragging');
            if (afterElement == null) {
                ui.elements.taskList.appendChild(draggedItem);
            } else {
                ui.elements.taskList.insertBefore(draggedItem, afterElement);
            }
        });

        ui.elements.taskList.addEventListener('drop', (e) => {
            e.preventDefault();
            this.updateTasksOrder();
        });
    }

    getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.task-item:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    updateTasksOrder() {
        const renderedItems = [...ui.elements.taskList.querySelectorAll('.task-item')];
        const newOrderIds = renderedItems.map(item => item.dataset.id);

        // Reorder tasks array based on the DOM order
        const reorderedTasks = newOrderIds.map(id => this.tasks.find(t => t.id === id));
        this.tasks = reorderedTasks;
        storage.saveTasks(this.tasks);
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.taskApp = new TaskApp();
});
