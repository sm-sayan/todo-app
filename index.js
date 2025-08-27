const inputBox = document.querySelector('#inputBox');
const addButton = document.querySelector('#addBtn');
const displayTodo = document.querySelector('.todoDisplay');

function addTodo() {
    let task = inputBox.value.trim();
    if (task !== "") {
        // create a paragraph for each task
        let newTask = document.createElement("p");
        // newTask.textContent = task;

        //task text span
        let taskText = document.createElement("span");
        taskText.textContent = task;

        //mark as complete on click
        taskText.addEventListener("click", () => {
            taskText.style.textDecoration = taskText.style.textDecoration === "line-through" ? "none" : "line-through";
        });
        newTask.appendChild(taskText);

        //add delete button to the task
        let delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
            displayTodo.removeChild(newTask);
        });
        newTask.appendChild(delBtn);

        // display the task
        displayTodo.appendChild(newTask);

        // clear input
        inputBox.value = "";
        inputBox.focus();
    } else {
        alert("Please write a task !");
    }
}

// delete button event handler


// add task when Enter is pressed
inputBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTodo();
    }
});

// add task when button is clicked
addButton.addEventListener("click", addTodo);
