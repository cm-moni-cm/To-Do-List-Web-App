let todoItemsContainer = document.getElementById("todoItemsContainer");
let todoButton = document.getElementById("onButton");
let todoList = [{
        text: "Learn HTML",
        uniqueId: 1
    },
    {
        text: "Learn CSS",
        uniqueId: 2
    },
    {
        text: "Learn JavaScript",
        uniqueId: 3
    }
];

let todocount = todoList.length;

function onTodoChange(checkboxId, labelId) {
    let checkboxElement = document.getElementById(checkboxId);
    let labelEl = document.getElementById(labelId);
    labelEl.classList.toggle("checked");
}

function onDeleteLabel(todoId) {
    let todoEl = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoEl);
}


function createAndAppendTodo(todo) {
    let checkboxId = "checkbox" + todo.uniqueId;
    let labelId = "label" + todo.uniqueId;
    let todoId = "todo" + todo.uniqueId;

    let todoElement = document.createElement("li");
    todoElement.id = todoId;
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;

    inputElement.onclick = function() {
        onTodoChange(checkboxId, labelId);
    };
    inputElement.classList.add("checkbox-input");
    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.id = labelId;
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;
    labelContainer.appendChild(labelElement);

    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");

    deleteIcon.onclick = function() {
        onDeleteLabel(todoId);
    };
    deleteIconContainer.appendChild(deleteIcon);
}

for (let todo of todoList) {
    createAndAppendTodo(todo);
}

function onTodoClickButton() {
    let inputUserEl = document.getElementById("todoUserInput");
    let userInputValue = inputUserEl.value;
    if (userInputValue === "") {
        alert("Enter Valid Text");
        return;
    }
    todocount = todocount + 1;

    let newTodo = {
        text: userInputValue,
        uniqueId: todocount
    };
    createAndAppendTodo(newTodo);
    inputUserEl.value = "";
}

todoButton.onclick = function() {
    onTodoClickButton();
};