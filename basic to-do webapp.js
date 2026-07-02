let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const input = document.getElementById("taskInput");

    const text = input.value.trim();

    if(text===""){
        alert("Enter a task");
        return;
    }

    tasks.push({
        text:text,
        completed:false,
        created:new Date().toLocaleString()
    });

    input.value="";

    saveTasks();

    displayTasks();
}

function displayTasks(){

    const pending=document.getElementById("pendingList");
    const completed=document.getElementById("completedList");

    pending.innerHTML="";
    completed.innerHTML="";

    tasks.forEach((task,index)=>{

        const li=document.createElement("li");

        li.innerHTML=`
        <div class="task-text">${task.text}</div>
        <div class="time">Added: ${task.created}</div>

        <div class="actions">
        ${
        !task.completed
        ?
        `<button onclick="completeTask(${index})">Complete</button>`
        :
        ""
        }

        <button onclick="editTask(${index})">Edit</button>

        <button onclick="deleteTask(${index})">Delete</button>

        </div>
        `;

        if(task.completed)
            completed.appendChild(li);
        else
            pending.appendChild(li);

    });

}

function completeTask(index){

    tasks[index].completed=true;

    saveTasks();

    displayTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();
}

function editTask(index){

    let newTask=prompt("Edit Task",tasks[index].text);

    if(newTask!==null && newTask.trim()!==""){

        tasks[index].text=newTask;

        saveTasks();

        displayTasks();
    }
}

displayTasks();