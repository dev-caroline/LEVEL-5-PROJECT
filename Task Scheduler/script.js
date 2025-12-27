let queue = JSON.parse(localStorage.getItem("tasks")) || [];
let processed = JSON.parse(localStorage.getItem("processed")) || [];

const taskList = document.getElementById("taskList");
const processList = document.getElementById("processList");


function update() {
    taskList.innerHTML = "";
    queue.forEach(task => {
        const li = document.createElement("li");
        li.className = "list-group-item list-group-item-info";
        li.textContent = task;
        taskList.appendChild(li);
    });
    processList.innerHTML = "";
    processed.forEach(task => {
        const li = document.createElement("li");
        li.className = "list-group-item list-group-item-info";
        li.textContent = task;
        processList.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(queue));
    localStorage.setItem("processed", JSON.stringify(processed));
}

const addTask = () => {
    const task = document.getElementById("taskInput").value.trim();
    if (task) {
        queue.push(task);
        update();
        document.getElementById("taskInput").value = "";
    }else{
        alert('No Task added yet')
    }
};

const processTask = () => {
    if (queue.length > 0) {
        const processedTask = queue.shift();
        processed.push(processedTask);
        update();
    } else {
        alert("No tasks to process");
    }
};

update();
