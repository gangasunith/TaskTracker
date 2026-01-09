let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
function addTask(){
    const input=document.getElementById("taskInput");
    const taskText=input.value.trim();
    if(taskText==="") return;
    tasks.push({text:taskText,completed:false});
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value="";
    renderTasks();
}

function toggleTask(index){
    tasks[index].completed=!tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks(){
    const list=document.getElementById("taskList");
    list.innerHTML="";
    tasks.forEach((task,index)=>{
        const li=document.createElement("li");
        const span=document.createElement("span");
        span.textContent=`${task.text}(${task.completed?"Completed":"Pending"})`;
        span.className=task.completed?"completed":"";
        const btn=document.createElement("button");
        btn.textContent="Mark Done";
        btn.onclick=()=>toggleTask(index);

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });
}
renderTasks();