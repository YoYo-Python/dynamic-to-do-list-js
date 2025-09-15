document.addEventListener('DOMContentLoaded', function(){
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    function addTask(){
        let taskText = taskInput.value.trim();
        if (taskText != ''){
            let newTask = document.createElement('li');
            newTask.textContent = taskText;
            let removeButton = document.createElement('button');
            removeButton.textContent ='Remove';
            removeButton.classList.add('remove-btn');
            removeButton.onclick = function(){
                this.parentNode.remove();
            }
            newTask.appendChild(removeButton);
            taskList.appendChild(newTask);
            taskInput.value = '';
        }
        else{
            alert('The Input is empty. Please write description of the task you would like to add!!')
        }
        
    }
    addButton.addEventListener('click', addTask)
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });
})