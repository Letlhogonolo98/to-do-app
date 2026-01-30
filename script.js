// Select elements we need to interact with
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const toggle = document.getElementById('darkModeToggle');
const categorySelect = document.getElementById('categorySelect');
const filterBtns = document.querySelectorAll('.filter-btn')

// LOAD TASKS ON STARTUP
document.addEventListener('DOMContentLoaded', getTasks);
window.addEventListener('load', getTasks);

addBtn.addEventListener('click', function() {
    const taskText = taskInput.value;
    const category = categorySelect.value; // Grab the category here
    if (taskText === "") return;

    createTaskElement(taskText, category);
    saveLocalTask(taskText, category); // Pass both to save
    
    taskInput.value = "";
});

taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addBtn.click(); });

// THE FUNCTION TO CREATE UI ELEMENTS 
function createTaskElement(text, category) {
    const li = document.createElement('li');
    li.setAttribute('data-category', category.toLowerCase());
    
    // Create the structure
    li.innerHTML = `
        <div class="task-content">
            <span>${text}</span>
            <span class="badge badge-${category.toLowerCase()}">${category}</span>
        </div>
        <button class="delete-btn">X</button>
    `;

    // Find the button we just created inside the LI
    const delBtn = li.querySelector('.delete-btn');

    delBtn.addEventListener('click', function() {
        // Add the animation class
        li.classList.add("fall");

        setTimeout(() => {
            if (li.parentNode) {
                li.remove();
                removeLocalTask(text);
            }
        }, 300); 

        li.addEventListener('transitionend', () => {
            li.remove();
            removeLocalTask(text);
        });
    });

    taskList.appendChild(li);
}

// LOCAL STORAGE LOGIC
function saveLocalTask(task, category) {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    // Save as an object instead of a string
    tasks.push({ text: task, category: category }); 
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasks() {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    
    // Clear the list first to avoid duplicates
    taskList.innerHTML = "";

    tasks.forEach(taskObj => {
        // We pass the stored text and stored category back into our creator function
        createTaskElement(taskObj.text, taskObj.category);
    });
}

function removeLocalTask(task) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

    // Listen for the "Enter" key inside the input field
taskInput.addEventListener('keypress', function (e){
    if(e.key == 'Enter'){
        addBtn.click(); // This manually triggers the button's click event

    }
});

toggle.addEventListener('change', function() {
    if (this.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark'); // Remember theme too!
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});

// Check for saved theme on page load
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        toggle.checked = true;
    }
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 1. Update active button UI
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        // 2. Get the filter value
        const filterValue = btn.getAttribute('data-filter');
        const allTasks = document.querySelectorAll('#taskList li');

        // 3. Loop through tasks and show/hide
        allTasks.forEach(task => {
            const taskCategory = task.getAttribute('data-category');

            if (filterValue === 'all' || filterValue === taskCategory) {
                task.classList.remove('hidden');
            } else {
                task.classList.add('hidden');
            }
        });
    });
});