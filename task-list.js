const menuButton=document.getElementById("menu-button");
const menu=document.querySelector(".menu");
const addFolder=document.getElementById("add-folder");
const removeFolder=document.getElementById("remove-folder");
const done=document.getElementById("done");
const all=document.getElementById("all");
const important=document.getElementById("important");
const today=document.getElementById("today");
const completed=document.getElementById("completed");
const allTaskNumbers=document.getElementById("all-task-numbers");
const importantTaskNumbers=document.getElementById("important-task-numbers");
const todayTaskNumbers=document.getElementById("today-task-numbers");
const completedTaskNumbers=document.getElementById("completed-task-numbers");
const folders=document.getElementById("folders");
const newFolder=document.getElementById("new-folder");
const newFolderName=document.getElementById("new-folder-name");
const addFolderOk=document.getElementById("add-folder-ok");
const cancel=document.getElementById("cancel");


let counter=0;
let tasksListImportant="";
let tasksListToday=""
let tasksListOthers="";
let allFolders=[
    {name:"Reminders",
     id: "folder-0",
     tasks:""
    }
];
update();

function update(){
    const savedFolders = JSON.parse(localStorage.getItem("folderTasks"));
    tasksListImportant=JSON.parse(localStorage.getItem("remindersImportant")) || [];
    tasksListToday=JSON.parse(localStorage.getItem("remindersToday")) || [];
    tasksListOthers=JSON.parse(localStorage.getItem("remindersOthers")) || [];
    allFolders = savedFolders && savedFolders.length ? savedFolders : [{ name: "Reminders", id: "folder-0", tasks: "" }];
    tasksListFolder={
        Important: tasksListImportant,
        Today: tasksListToday,
        Others: tasksListOthers
    }
    const allCount=tasksListImportant.length + tasksListToday.length + tasksListOthers.length;
    const importantCount=tasksListImportant.length;
    const todayCount=tasksListToday.length;
    allTaskNumbers.innerHTML=`${allCount} tasks`;
    importantTaskNumbers.innerHTML=`${importantCount} tasks`;
    todayTaskNumbers.innerHTML=`${todayCount} tasks`;
    let reminderCount=0;
    for(let i=0; i<3 ;i++){
        const temp=Object.values(tasksListFolder)[i];
        reminderCount +=temp.filter(j=>j.folder === "Reminders").filter(j=>j.finish===false).length
    }
    folders.innerHTML="";
    counter=1;
    const htmlReminders= `<div><div></div>
      <div class="folder" id="folder-0">
      <div></div>
      <a class="next-icon" aria-label="next-icon" href="folder.html"><span><svg class="folder-task" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
</svg>
<span>Reminders</span></span><span><span class="number">${reminderCount}</span><img id="next" src="next.png" width="10px" height="10px" alt="next-icon"></span></a>
   </div>
   </div>`
   folders.insertAdjacentHTML("beforeend",htmlReminders)
   counter++;
    allFolders.slice(1).forEach(i=>{
        let folderCount=0;
    for(let z=0; z<3 ;z++){
        const temp=Object.values(tasksListFolder)[z];
        folderCount +=temp.filter(j=>j.folder === i.name).filter(j=>j.finish===false).length
    }
        const html= `<div>
      <hr class="line" id="line-${counter}">
      <div class="folder" id="${i.id}">
      <button class="minus-folder hidden" aria-label="minus-folder"><img id="minus" src="minus-folder.png" width="20px" height="20px" alt="minus-folder"></button>
      <a class="next-icon" aria-label="next-icon" href="folder.html"><span><svg class="folder-task" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
</svg>
<span>${i.name}</span></span><span><span class="number">${folderCount}</span><img id="next" src="next.png" width="10px" height="10px" alt="next-icon"></span></a>
   </div>
   </div>`
   folders.insertAdjacentHTML("beforeend",html)
   counter++;
    })
}


document.addEventListener("click",(e)=>{
if(!menu.contains(e.target) && !menuButton.contains(e.target) ){
    if(e.isFolderClicked){
        return
    }
    menu.classList.add("hidden");
   menuButton.classList.remove("hidden")
}
})

menuButton.addEventListener("click",()=>{
    menuButton.classList.add("hidden");
    menu.classList.remove("hidden");
})

addFolder.addEventListener("click",()=>{
    newFolder.showModal();
    newFolderName.value=""
});
cancel.addEventListener("click",()=>{
        newFolder.close()
     })
addFolderOk.addEventListener("click",()=>{
        const temp=newFolderName.value;
        if(!temp){
            alert("Enter List Name")
        }else{
            newFolder.close();
            counter++;
            allFolders.push({
            name:`${temp}`,
            id:`folder-${counter}`,
            tasks:""
        })
             const html= `<div>
      <hr class="line" id="line-${counter}">
      <div class="folder" id="folder-${counter}">
      <button class="minus-folder hidden" aria-label="minus-folder"><img id="minus" src="minus-folder.png" width="20px" height="20px" alt="minus-folder"></button>
      <a class="next-icon" aria-label="next-icon" href="folder.html"><span><svg class="folder-task" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
</svg>
<span>${temp}</span></span><span><span class="number">0</span><img id="next" src="next.png" width="10px" height="10px" alt="next-icon"></span></a>
   </div>
   </div>`
   folders.insertAdjacentHTML("beforeend",html)
        }

     });

newFolderName.addEventListener("keydown", ()=> {
    if (event.key === "Enter") {
              const temp=newFolderName.value;
        if(!temp){
            alert("Enter List Name")
        }else{
            newFolder.close();
            counter++;
            allFolders.push({
            name:`${temp}`,
            id:`folder-${counter}`,
            tasks:""
        })
             const html= `<div>
      <hr class="line" id="line-${counter}">
      <div class="folder" id="folder-${counter}">
      <button class="minus-folder hidden" aria-label="minus-folder"><img id="minus" src="minus-folder.png" width="20px" height="20px" alt="minus-folder"></button>
      <a class="next-icon" aria-label="next-icon" href="folder.html"><span><svg class="folder-task" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
</svg>
<span>${temp}</span></span><span><span class="number">0</span><img id="next" src="next.png" width="10px" height="10px" alt="next-icon"></span></a>
   </div>
   </div>`
   folders.insertAdjacentHTML("beforeend",html)
        }

    }
});


removeFolder.addEventListener("click",()=>{
    const minusFolder=document.querySelectorAll(".minus-folder");
    minusFolder.forEach((i)=>i.classList.remove("hidden"))
    done.classList.remove("hidden");
    menuButton.classList.add("hidden");
    all.disabled=true;
    completed.disabled=true;
    important.disabled=true;
    today.disabled=true;
    const nextIcon=document.querySelectorAll(".next-icon");
    nextIcon.forEach(i=>i.disabled=true);
    addFolder.classList.add("hidden");
    removeFolder.classList.add("hidden")

})

folders.addEventListener("click",(e)=>{
    if(e.target.closest(".minus-folder")){
       e.target.closest(".folder").parentElement.remove();
       menuButton.classList.add("hidden");
       e.isFolderClicked=true;
       const index=allFolders.findIndex(i=>i.id ===e.target.closest(".folder").id);
       allFolders.splice(index,1)
    }else{
        localStorage.setItem("folderTasks",JSON.stringify(allFolders));
        let folderName=e.target.closest(".folder").children[1].children[0].children[1].innerHTML;
        localStorage.setItem("folderTitle",JSON.stringify(folderName));
    }
})

done.addEventListener("click",()=>{
    const minusFolder=document.querySelectorAll(".minus-folder");
    minusFolder.forEach((i)=>i.classList.add("hidden"));
    all.disabled=false;
    completed.disabled=false;
    important.disabled=false;
    today.disabled=false;
    let nextIcon=document.querySelectorAll(".next-icon");
    nextIcon.forEach(i=>i.disabled=false);
    addFolder.classList.remove("hidden");
    removeFolder.classList.remove("hidden");
    menu.classList.add("hidden");
    menuButton.classList.remove("hidden");
    done.classList.add("hidden");
})

all.addEventListener("click",()=>{
    localStorage.setItem("folderTasks",JSON.stringify(allFolders));
})

important.addEventListener("click",()=>{
    localStorage.setItem("folderTasks",JSON.stringify(allFolders));
})

today.addEventListener("click",()=>{
    localStorage.setItem("folderTasks",JSON.stringify(allFolders));
})
completed.addEventListener("click",()=>{
    localStorage.setItem("folderTasks",JSON.stringify(allFolders));
})
