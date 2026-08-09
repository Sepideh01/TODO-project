const menuButton=document.getElementById("menu-button");
const menu=document.querySelector(".menu");
const addFolder=document.getElementById("add-folder");
const removeFolder=document.getElementById("remove-folder");
const done=document.getElementById("done");
const all=document.getElementById("all");
const today=document.getElementById("today");
const urgent=document.getElementById("urgent");
const completed=document.getElementById("completed");
const allTaskNumbers=document.getElementById("all-task-numbers");
const todayTaskNumbers=document.getElementById("today-task-numbers");
const uegentTaskNumbers=document.getElementById("urgent-task-numbers");
const completedTaskNumbers=document.getElementById("completed-task-numbers");
const folders=document.getElementById("folders");
const newFolder=document.getElementById("new-folder");
const newFolderName=document.getElementById("new-folder-name");
const addFolderOk=document.getElementById("add-folder-ok");
const cancle=document.getElementById("cancle");


let counter=0;

document.addEventListener("click",(e)=>{
if(!menu.contains(e.target) && !menuButton.contains(e.target) && !folders.contains(e.target)){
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
cancle.addEventListener("click",()=>{
        newFolder.close()
     })
addFolderOk.addEventListener("click",()=>{
        const temp=newFolderName.value;
        const test=temp.replace(/\s/g, "")
        if(!test){
            alert("Enter List Name")
        }else{
            newFolder.close();
            counter++;
             const html= `<div>
      <hr class="line" id="line-${counter}">
      <div class="folder" id="folder-${counter}">
      <button class="minus-folder hidden" aria-label="minus-folder"><img id="minus" src="minus-folder.png" width="20px" height="20px" alt="minus-folder"></button>
      <button class="next-icon" aria-label="next-icon"><span><svg class="folder-task" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
</svg>
<span>${temp}</span></span><span><span class="number">0</span><img id="next" src="next.png" width="10px" height="10px" alt="next-icon"></span></button>
   </div>
   </div>`
   folders.insertAdjacentHTML("beforeend",html)
        }

     });

removeFolder.addEventListener("click",()=>{
    const minusFolder=document.querySelectorAll(".minus-folder");
    minusFolder.forEach((i)=>i.classList.remove("hidden"));
    done.classList.remove("hidden");
    menuButton.classList.add("hidden");
    all.disabled=true;
    completed.disabled=true;
    today.disabled=true;
    urgent.disabled=true;
    const nextIcon=document.querySelectorAll(".next-icon");
    nextIcon.forEach(i=>i.disabled=true);
    addFolder.classList.add("hidden");
    removeFolder.classList.add("hidden")

})

folders.addEventListener("click",(e)=>{
    if(e.target.closest(".minus-folder")){
       e.target.closest(".folder").parentElement.remove();
       menuButton.classList.add("hidden");
       done.classList.remove("hidden");
       e.isFolderClicked=true
    }
})
done.addEventListener("click",()=>{
    const minusFolder=document.querySelectorAll(".minus-folder");
    minusFolder.forEach((i)=>i.classList.add("hidden"))
    all.disabled=false;
    completed.disabled=false;
    today.disabled=false;
    urgent.disabled=false;
    const nextIcon=document.querySelectorAll(".next-icon");
    nextIcon.forEach(i=>i.disabled=false);
    addFolder.classList.remove("hidden");
    removeFolder.classList.remove("hidden")
    done.classList.add("hidden");
})
