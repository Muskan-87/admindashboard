let tasks = [];

/* LOAD DATA */
window.onload = () => {
  const saved = localStorage.getItem("tasks");
  if(saved){
    tasks = JSON.parse(saved);
    renderTasks();
  }
};

/* SAVE */
function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ADD TASK */
function addTask(){

  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if(text === "") return;

  tasks.push({
    name:text,
    done:false
  });

  input.value="";
  saveTasks();
  renderTasks();
}

/* TOGGLE COMPLETE */
function toggleTask(index){
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

/* DELETE */
function deleteTask(index){
  tasks.splice(index,1);
  saveTasks();
  renderTasks();
}

/* RENDER TASKS */
function renderTasks(){

  const search =
  document.getElementById("search").value.toLowerCase();

  const list = document.getElementById("taskList");
  list.innerHTML="";

  let completed = 0;

  tasks
  .filter(t => t.name.toLowerCase().includes(search))
  .forEach((task,index)=>{

    if(task.done) completed++;

    list.innerHTML += `
      <div class="task">
        <span class="${task.done ? 'done' : ''}">
          ${task.name}
        </span>

        <button onclick="toggleTask(${index})">
          ${task.done ? "Undo" : "Done"}
        </button>

        <button class="delete"
          onclick="deleteTask(${index})">
          Delete
        </button>
      </div>
    `;
  });

  /* UPDATE CARDS */
  document.getElementById("totalTasks").innerText =
    tasks.length;

  document.getElementById("completed").innerText =
    completed;

  document.getElementById("pending").innerText =
    tasks.length - completed;
}
