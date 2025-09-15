document.addEventListener('DOMContentLoaded', function () {
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Initialize the tasks array by trying to load from Local Storage.
    // If no tasks are found, it defaults to an empty array.
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Function to render tasks from the 'tasks' array to the DOM.
    // This is the single source of truth for your UI.
    function renderTasks() {
        // Clear the entire list to prevent duplicates on re-render.
        taskList.innerHTML = '';

        // Loop through each task in the array.
        tasks.forEach(taskText => {
            const li = document.createElement('li');
            li.textContent = taskText;

            const removeButton = document.createElement('button');
            removeButton.textContent = 'Remove';
            removeButton.classList.add('remove-btn');

            removeButton.onclick = function () {
                // Find the index of the task's text in the array.
                const taskIndex = tasks.indexOf(li.textContent.replace('Remove', '').trim());
                if (taskIndex > -1) {
                    tasks.splice(taskIndex, 1); // Remove the task from the array.
                    saveTasks(); // Save the updated array to Local Storage.
                    renderTasks(); // Re-render the UI to reflect the change.
                }
            };

            li.appendChild(removeButton);
            taskList.appendChild(li);
        });
    }

    // Function to add a new task from the input field.
    function addTask() {
        let taskText = taskInput.value.trim();
        if (taskText !== '') {
            tasks.push(taskText); // Add the new task to the array.
            saveTasks(); // Save the updated array.
            renderTasks(); // Re-render the UI to show the new task.
            taskInput.value = ''; // Clear the input field.
        } else {
            alert('The input is empty. Please write a description of the task you would like to add!');
        }
    }

    // Function to save the 'tasks' array to Local Storage.
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Initial call to render tasks when the page loads.
    renderTasks();

    // Attach event listeners only once.
    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});