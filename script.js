document.addEventListener('DOMContentLoaded', function () {
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function loadTasks() {
        taskList.innerHTML = '';
        tasks.forEach(taskText => {
            const li = document.createElement('li');
            li.textContent = taskText;

            const removeButton = document.createElement('button');
            removeButton.textContent = 'Remove';
            removeButton.classList.add('remove-btn');

            removeButton.onclick = function () {
                const taskIndex = tasks.indexOf(li.textContent.replace('Remove', '').trim());
                if (taskIndex > -1) {
                    tasks.splice(taskIndex, 1);
                    saveTasks();
                    loadTasks();
                }
            };

            li.appendChild(removeButton);
            taskList.appendChild(li);
        });
    }

    // This is your modified addTask function
    function addTask() {
        let taskText = taskInput.value.trim();
        if (taskText !== '') {
            tasks.push(taskText);
            saveTasks();
            loadTasks();
            taskInput.value = '';
        } else {
            alert('The input is empty. Please write a description of the task you would like to add!');
        }
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    loadTasks();

    addButton.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});