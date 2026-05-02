let user_inp=document.querySelector("#inputBox");
let addBtn=document.querySelector("#addButton");
let taskBox=document.querySelector(".task-box")

let tasks=JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}


function createTask(task_info){
    let d=document.createElement("div");
    d.classList.add("task");

    if(task_info.completed){
        d.classList.add("completed");
    }

    let para=document.createElement("p");
    para.innerText=task_info.text;
    d.insertAdjacentElement("beforeend",para);

    let btnDiv=document.createElement("div");
    btnDiv.classList.add("buttons");

    let check=document.createElement("input");
    check.type = "checkbox";
    check.checked = task_info.completed;
    btnDiv.insertAdjacentElement("beforeend",check);

    let i=document.createElement("i");
    i.classList.add("fa-solid");
    i.classList.add("fa-square-xmark");
    btnDiv.insertAdjacentElement("beforeend",i);

    d.insertAdjacentElement("beforeend",btnDiv);

    return d;
}

function print(){
    taskBox.innerHTML="";
    tasks.forEach(e => {
        let newT=createTask(e);
        taskBox.append(newT);
    });
}
addBtn.addEventListener("click",function(e){
    
    if(user_inp.value.trim() != ""){
        let task_name=user_inp.value.trim();
        let t_input={
                    text:task_name,
                    completed:false
                    };
        tasks.unshift(t_input);
        console.log(tasks);
        saveTasks();
        print();
        
    }
    user_inp.value="";
});


taskBox.addEventListener("click",function(e){
    if(e.target.tagName === "I"){
        let taskText =
      e.target.closest(".task").querySelector("p").innerText;

      tasks = tasks.filter(task => task.text !== taskText);

      saveTasks();
      print();
    }
    if(e.target.tagName === "INPUT"){
        let taskText =
   e.target.closest(".task").querySelector("p").innerText;

   tasks.forEach(task=>{
      if(task.text === taskText){
         task.completed = !task.completed;
      }
   });

   saveTasks();
   print();
    }
});

print();