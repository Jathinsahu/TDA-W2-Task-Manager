# FocusTask - Interactive Task Manager

A simple, elegant, and interactive task management application built with vanilla JavaScript, HTML, and CSS. This project focuses on clean code structure and beginner-friendly implementation of core web technologies.

## 🚀 Features

- **Add, Edit, & Delete Tasks**: Effortlessly manage your daily to-dos.
- **Mark as Complete**: Keep track of your progress by checking off tasks.
- **Data Persistence**: Your tasks are saved automatically using `localStorage`.
- **Filtering**: View all tasks, or filter by 'Active' and 'Completed'.
- **Drag & Drop**: Reorder your tasks by dragging them into your preferred order.
- **Dark/Light Mode**: Switch between themes for a comfortable viewing experience.
- **Responsive Design**: Works beautifully on desktops, tablets, and mobile phones.
- **Statistics**: Real-time updates on your task counts.

## 📁 File Structure

```text
week2-task-manager/
│── index.html          # Main HTML structure
│── css/
│   ├── style.css       # Core styling and layout
│   └── theme.css       # Color variables for light/dark mode
│── js/
│   ├── app.js         # Main application logic & event handling
│   ├── storage.js     # LocalStorage management
│   ├── ui.js          # DOM manipulation and rendering
│   └── utils.js       # Helper functions
│── README.md           # Project documentation
└── .gitignore         # Files to be ignored by Git
```

## 🛠️ How to Use

1. **Add a Task**: Type your task in the input field at the top and press "Add Task" or Enter.
2. **Complete a Task**: Click the checkbox next to a task to mark it as done.
3. **Edit a Task**: Click the pencil icon (✎) or double-click the task text to rename it.
4. **Delete a Task**: Click the delete icon (✖) to remove a task permanently.
5. **Reorder**: Click and hold the drag handle (⠿) to move a task up or down.
6. **Switch Theme**: Click the moon/sun icon in the top right to toggle between Dark and Light mode.
7. **Filter**: Use the "All", "Active", and "Completed" buttons to filter your view.

## 💻 Tech Stack

- **HTML5**: Semantic tags for better accessibility and SEO.
- **CSS3**: Custom variables, Flexbox, and CSS Grid for layout.
- **JavaScript (ES6+)**: Modular approach with classes and arrow functions.
- **LocalStorage**: For client-side data persistence.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
