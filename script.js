const tasks = [
    // Easy Tasks
    { id: 1, name: "Drink a glass of water", difficulty: "easy" },
    { id: 2, name: "Stretch for 5 minutes", difficulty: "easy" },
    { id: 3, name: "Take a 10-minute walk", difficulty: "easy" },
    { id: 4, name: "Listen to a favorite song", difficulty: "easy" },
    
    // Medium Tasks
    { id: 5, name: "Organize your workspace", difficulty: "medium" },
    { id: 6, name: "Reply to pending emails", difficulty: "medium" },
    { id: 7, name: "Read an article or book chapter", difficulty: "medium" },
    { id: 8, name: "Review your weekly goals", difficulty: "medium" },
    
    // Hard Tasks
    { id: 9, name: "Complete a complex coding problem", difficulty: "hard" },
    { id: 10, name: "Write a detailed project proposal", difficulty: "hard" },
    { id: 11, name: "Go for an intense 45-minute workout", difficulty: "hard" },
    { id: 12, name: "Deep clean your entire room", difficulty: "hard" }
];

const moodLogic = {
    tired: ['easy'],
    stressed: ['easy', 'medium'],
    neutral: ['medium'],
    happy: ['medium', 'hard'],
    motivated: ['easy', 'medium', 'hard']
};

document.addEventListener('DOMContentLoaded', () => {
    const moodButtons = document.querySelectorAll('.mood-btn');
    const tasksSection = document.getElementById('tasks-section');
    const taskList = document.getElementById('task-list');

    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update UI state
            moodButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            // Render matching tasks
            const mood = btn.getAttribute('data-mood');
            displayTasks(mood);
        });
    });

    function displayTasks(mood) {
        // Clear previous tasks
        taskList.innerHTML = '';
        
        // Show tasks section
        tasksSection.removeAttribute('hidden');

        // Filter and shuffle tasks slightly or just filter
        const allowedDifficulties = moodLogic[mood];
        const filteredTasks = tasks.filter(task => allowedDifficulties.includes(task.difficulty));

        // Inject elements with staggered animation
        filteredTasks.forEach((task, index) => {
            const taskEl = document.createElement('div');
            taskEl.className = `task-item ${task.difficulty}`;
            taskEl.style.animationDelay = `${index * 0.08}s`;
            
            taskEl.innerHTML = `
                <span class="task-name">${task.name}</span>
                <span class="task-difficulty ${task.difficulty}">${task.difficulty}</span>
            `;
            
            taskList.appendChild(taskEl);
        });
    }
});
