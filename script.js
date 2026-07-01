const taskInput = document.getElementById("taskInput");

const addButton = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addTask();
    }

});

function addTask() {

    const task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task.");

        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");

    span.className = "taskText";

    span.textContent = task;

    span.addEventListener("click", function () {

        span.classList.toggle("completed");

    });

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.className = "deleteBtn";

    deleteButton.addEventListener("click", function () {

        li.remove();

    });

    li.appendChild(span);

    li.appendChild(deleteButton);

    taskList.appendChild(li);

    taskInput.value = "";

    taskInput.focus();

}