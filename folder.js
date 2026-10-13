const back=document.getElementById("back");
const menuButton=document.getElementById("menu-button");
const select=document.getElementById("select");
const showHideCompleteded=document.getElementById("show-hide-completed");
const add=document.getElementById("add");
const tasks=document.getElementById("tasks");
const taskDiv=document.querySelector(".taskdiv");
const subMenu=document.querySelector(".sub-menu");
const done=document.getElementById("done");
const addDiv=document.querySelector(".add-div");
const bottomMenu=document.querySelector(".bottom-menu");
const transfer=document.getElementById("transfer");
const trash=document.getElementById("trash");
const complete=document.getElementById("complete");
const show=document.querySelector(".show");
const hide=document.querySelector(".hide");
const transferFolders=document.getElementById("transfer-folders")
const transferMain=document.getElementById("transfer-main")
const transferCancle=document.getElementById("transfer-cancel")
const transferOk=document.getElementById("transfer-ok");
const setTimeDate=document.getElementById("set-time-date");
const detailsTitle=document.querySelector(".details-title");
const detailsCancel=document.querySelector(".details-cancel");
const detailsDone=document.querySelector(".details-done");
const detailsDateInput=document.getElementById("details-date-input");
const detailsTimeInput=document.getElementById("details-time-input");
const folderNameInTitle=document.querySelector(".folder-name-in-title");
const reset=document.getElementById("reset");

let tasksListFolder;
let taskSelectedToTransfer=[];
let tasksListOthers;
let tempTaskName="";
let currentTask="";
let captionDate="";
let captionTime="";
let value="";
let temp="";
let tempIndex="";
let tasksListImportant = [];
let tasksListToday = [];
let allFolders = [];
let folderName ;
let htmlTemp=""
let tempDate = "";
let tempTime = "";

update();

function update(){
    tasksListImportant=JSON.parse(localStorage.getItem("remindersImportant")) || [];
    tasksListToday=JSON.parse(localStorage.getItem("remindersToday")) || [];
    tasksListOthers=JSON.parse(localStorage.getItem("remindersOthers")) || [];
    allFolders=JSON.parse(localStorage.getItem("folderTasks")) || [];
    folderName=JSON.parse(localStorage.getItem("folderTitle")) || "";
    folderNameInTitle.innerHTML=folderName;
    tasksListFolder={
        Important: tasksListImportant,
        Today: tasksListToday,
        Others: tasksListOthers
    }
    uncompletedTasks()
    transferToFolders();
}


/* menu*/
menuButton.addEventListener("click",()=>{
    subMenu.classList.remove("hidden");
})

document.addEventListener("click",(e)=>{
    /* در صورت کلیک هرجا غیر منو پایین و select، منو پایین بسته بشه*/
    if(!bottomMenu.classList.contains("hidden") && !select.contains(e.target) && !bottomMenu.contains(e.target) && !tasks.contains(e.target)){
          bottomMenu.classList.add("hidden");
          addDiv.classList.remove("hidden");
          done.classList.add("hidden");
          menuButton.classList.remove("hidden")
    }
     /*هر جا غیر منو کلیک شد، submenu بساه بشه*/
    if(!subMenu.contains(e.target) && !menuButton.contains(e.target) ){
   subMenu.classList.add("hidden");
}
})

showHideCompleteded.addEventListener("click",()=>{
    if(hide.classList.contains("hidden")){
        show.classList.add("hidden");
        hide.classList.remove("hidden");
        completedTasks();
    }else{
        hide.classList.add("hidden");
        show.classList.remove("hidden")
        uncompletedTasks();
    }
})

/* show-hide completed tasks buttom*/
function uncompletedTasks(){
    tasks.innerHTML="";
    for(let j=0; j<3; j++){
        htmlTemp=`<div class="style-folder"><div class="style-folder-title">${Object.keys(tasksListFolder)[j]}</div><hr></div><div class="tasks-${Object.keys(tasksListFolder)[j]}"></div>`;
    tasks.insertAdjacentHTML("beforeend",htmlTemp)
    let temp=Object.values(tasksListFolder)[j]
    temp.filter(i=>i.folder === folderName).forEach(i=>{
        if(i.finish===false){
        const html=` <div class="taskDiv">
        <div class="task">
            <input type="checkbox" class="checkbox">
            <input type="text" class="task-title" id="${i.id}" value="${i.title}"/>
            <button class="set-time"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
</svg>
</button>
        </div>
        <div class="caption">
        <div class="caption-text">${i.folder}</div><div class="caption-date">${i.date? ",": ""}${i.date}</div><div class="caption-time">${i.time? ",": ""}${i.time}</div>
        </div>
        </div>`
        document.querySelector(`.tasks-${Object.keys(tasksListFolder)[j]}`).insertAdjacentHTML("beforeend", html);
}})}
}

function completedTasks(){
    tasks.innerHTML="";
    for(let j=0; j<3; j++){
        htmlTemp=`<div class="style-folder"><div class="style-folder-title">${Object.keys(tasksListFolder)[j]}</div><hr></div><div class="tasks-${Object.keys(tasksListFolder)[j]}"></div>`;
    tasks.insertAdjacentHTML("beforeend",htmlTemp)
    let temp=Object.values(tasksListFolder)[j];
    temp.filter(i=>i.folder === folderName).forEach(i=>{
        const html=`<div class="taskDiv">
         <div class="task">
            <input type="checkbox" class="checkbox" ${i.finish ? "checked" : ""}/>
            <input type="text" class="task-title" id="${i.id}" value="${i.title}"/><button class="set-time"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
</svg>
</button>
        </div>
        <div class="caption">
        <div class="caption-text">${i.folder}</div><div class="caption-date">${i.date? ",": ""}${i.date}</div><div class="caption-time">${i.time? ",": ""}${i.time}</div>
        </div>
        </div>`
        document.querySelector(`.tasks-${Object.keys(tasksListFolder)[j]}`).insertAdjacentHTML("beforeend", html);
    })
    }}

/*back*/
back.addEventListener("click",()=>{
    localStorage.setItem("remindersImportant",JSON.stringify(Object.values(tasksListFolder)[0]));
    localStorage.setItem("remindersToday",JSON.stringify(Object.values(tasksListFolder)[1]));
    localStorage.setItem("remindersOthers",JSON.stringify(Object.values(tasksListFolder)[2]));
})

/*add*/
add.addEventListener("click", ()=>{
    const html=`<div class="taskDiv">
        <div class="task">
            <input type="checkbox" class="checkbox" disabled/>
            <input type="text" class="task-title" id="${Date.now()}"/>
            <button class="set-time"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
            </button>
        </div>
        <div class="caption">
        <div class="caption-text">${folderName}</div><div class="caption-date"></div><div class="caption-time"></div>
        </div>
        </div>`
    tasks.querySelector(".tasks-Others").insertAdjacentHTML("beforeend", html);
    addDiv.classList.add("hidden");
    menuButton.classList.add("hidden");
    done.classList.remove("hidden");
    done.disabled = true;
    tasks.querySelectorAll(".set-time").forEach(i=>i.disabled=true);

})

tasks.addEventListener("input", (e) => {
    if (e.target.matches(".task-title")) {
        done.disabled = !e.target.value.trim();
    }
});

document.addEventListener("click",(e)=>{
/* در صورت خالی بودن task اون خط بسته بشه و دکمه done غیر فعال باشه*/
    if(!tasks.querySelector(".tasks-Others").children.length){
        return
    }
    else{
        const lastElement=tasks.querySelector(".tasks-Others").lastElementChild.querySelector(".task-title")
        if(!lastElement.contains(e.target) && !add.contains(e.target) && !lastElement.value){
            tasks.querySelector(".tasks-Others").lastElementChild.remove();
            addDiv.classList.remove("hidden");
            done.classList.add("hidden");
            done.disabled=true;
            menuButton.classList.remove("hidden");
        }
    }
})

/*select*/
select.addEventListener("click",()=>{
    if(tasks.querySelector(".tasks-Important").children.length || tasks.querySelector(".tasks-Today").children.length || tasks.querySelector(".tasks-Others").children.length){
        subMenu.classList.add("hidden");
        addDiv.classList.add("hidden");
        bottomMenu.classList.remove("hidden");
        menuButton.classList.add("hidden");done.classList.remove("hidden");
        done.disabled=false;
        trash.disabled=false;
        transfer.disabled=false;
        complete.disabled=false;
        [...tasks.querySelector(".tasks-Important").children,...tasks.querySelector(".tasks-Today").children,...tasks.querySelector(".tasks-Others").children].forEach(i=>{i.querySelector(".task-title").disabled=true;
                                        i.querySelector(".checkbox").disabled=false
                                        i.querySelector(".set-time").disabled=true;
                                        i.children[0].children[0].checked=false}
        )
    }
})

/*trash*/
trash.addEventListener("click",()=>{
    let temp="";
    for(let z=0;z<3;z++){
        temp=document.querySelector(`.tasks-${Object.keys(tasksListFolder)[z]}`)
        temp.querySelectorAll(".checkbox:checked").forEach(i=>{
        const index=Object.values(tasksListFolder)[z].findIndex(j=>j.id === i.parentElement.children[1].id);
        if(index !== -1){
            Object.values(tasksListFolder)[z].splice(index,1);
            i.closest(".taskDiv").remove();
        }})
}})

/*complete*/
complete.addEventListener("click",()=>{
    let temp=""
    for(let z=0;z<3;z++){
        temp=document.querySelector(`.tasks-${Object.keys(tasksListFolder)[z]}`)
        temp.querySelectorAll(".checkbox:checked").forEach(i=>{
        const index=Object.values(tasksListFolder)[z].findIndex(j=>j.id === i.parentElement.children[1].id);
        if(index !== -1){
            Object.values(tasksListFolder)[z][index].finish=true;
            if(hide.classList.contains("hidden")){
                i.closest(".taskDiv").remove();
            }
        }})
}})

/*transfer*/
transfer.addEventListener("click",()=>{
    taskSelectedToTransfer=tasks.querySelectorAll(".checkbox:checked");
   transferFolders.showModal();
})

transferCancle.addEventListener("click",()=>{
    transferFolders.close();
    araseCheckbox()
})

transferOk.addEventListener("click",()=>{
    const whichFolder=transferMain.querySelector(".transfer-checkbox:checked").parentElement.children[2].innerHTML
    if(whichFolder!==folderName){
    taskSelectedToTransfer.forEach(i=>{
        const temp=i.parentElement.children[1];
        for(let z=0;z<3;z++){
            let index=Object.values(tasksListFolder)[z].findIndex(j=>j.id===temp.id)
            if(index!== -1){
            Object.values(tasksListFolder)[z][index].folder=whichFolder;
        }}
        i.closest(".taskDiv").remove();
    })}
    transferFolders.close()
    araseCheckbox();
    tasks.querySelectorAll(".task-title").forEach(i=>i.disabled=false);
    tasks.querySelectorAll(".checkbox").forEach(i=>i.disabled=false);
    tasks.querySelectorAll(".set-time").forEach(i=>i.disabled=false);
})

/*done*/
done.addEventListener("click",()=>{
    if(show.classList.contains("hidden")){
        completedTasks();
    }
    done.classList.add("hidden");
    addDiv.classList.remove("hidden");
    menuButton.classList.remove("hidden");
    tasks.querySelectorAll(".checkbox").forEach(i=>i.disabled=false);
    tasks.querySelectorAll(".task-title").forEach(i=>i.disabled=false);
    tasks.querySelectorAll(".set-time").forEach(i=>i.disabled=false);
    })

 /* در صورت کلیک شدن هرجایی از صفحه تابع update رو اجرا کن که در آنجا چک میکنه ایا input ای تغییر کرده یا نه*/
tasks.addEventListener("change",(e)=>{
        const purpose=e.target.parentElement;
        let n=true;
        for(let z=0;z<3;z++){
            const exist=Object.values(tasksListFolder)[z].findIndex(j=>j.id===purpose.children[1].id)
/* اگر از قبل بود حالا چک کن کدوم INPUT  تغییر کرده*/
            if(exist !== -1){
                n=false;
                if(e.target.matches(".checkbox") && e.target.checked && bottomMenu.classList.contains("hidden")){
                    setTimeout(()=>{
                        if(show.classList.contains("hidden")){
                            purpose.parentElement.remove();
                        }
                    Object.values(tasksListFolder)[z][exist].finish=true;
                    },100)
                    }else if(e.target.matches(".checkbox") && e.target.checked===false && bottomMenu.classList.contains("hidden")){
                    setTimeout(()=>{
                    Object.values(tasksListFolder)[z][exist].finish=false;
                    },100)
                    }else if (e.target.matches(".task-title") && done.classList.contains("hidden")){
                  Object.values(tasksListFolder)[z][exist].title=e.target.value;
                }
            }}
                if(n){
                tasksListOthers.push({
                title:e.target.value,
                folder:folderName,
                finish:false,
                date:"",
                time:"",
                id:e.target.id
         })}})


function transferToFolders(){
    transferMain.innerHTML = `<div class="transfer-add-folder"><div></div>
            <input type="radio" name="folder" class="transfer-checkbox" checked>
            <div>Reminders</div>
            </div>`;
    const folderNames=[];
    allFolders.forEach(i=>folderNames.push(i.name));
    folderNames.splice(0,1)
    folderNames.forEach(i=>{
        const html=`
        <div class="transfer-add-folder">
        <hr>
            <input type="radio" name="folder" class="transfer-checkbox">
            <div>${i}</div>
            </div>`
        transferMain.insertAdjacentHTML("beforeend",html)
    })
}

function araseCheckbox(){
    tasks.querySelectorAll(".checkbox").forEach(i=>i.checked=false)
}


/*در صورتیکه دکمه set-time زده شود، صفحه تنظیم روز و ساعت باز شود.*/
document.addEventListener("click",(e)=>{
    if(e.target.closest(".set-time")){
        const setTime=e.target.closest(".set-time");
        tempTaskName=setTime.parentElement.children[1];
        value=tempTaskName.value;
        currentTask=setTime.closest(".taskDiv");
        captionDate=currentTask.children[1].children[1];
        captionTime=currentTask.children[1].children[2];
        detailsTitle.value=value;
        for(let z=0;z<3;z++){
            tempIndex=Object.values(tasksListFolder)[z].findIndex(i=>i.id===tempTaskName.id);
        if(tempIndex !== -1){
            detailsDateInput.value=Object.values(tasksListFolder)[z][tempIndex].date || "";
            detailsTimeInput.value=Object.values(tasksListFolder)[z][tempIndex].time || "";
            break
        }}
        tempDate=detailsDateInput.value;
        tempTime=detailsTimeInput.value;
        setTimeDate.showModal();
        }
})

detailsDateInput.addEventListener("change",()=>{
    tempDate= detailsDateInput.value
})

detailsTimeInput.addEventListener("change",()=>{
    tempTime= detailsTimeInput.value
})

detailsCancel.addEventListener("click",()=>{
    setTimeDate.close();
})

detailsDone.addEventListener("click",()=>{
    if(!detailsTitle.value.trim()){
        alert("Task's name can't be empty");

    }else{
        tempTaskName.value=detailsTitle.value.trim()
    setTimeDate.close();
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    for(let z=0;z<3;z++){
        tempIndex=Object.values(tasksListFolder)[z].findIndex(i=>i.id===tempTaskName.id);
        if(tempIndex !== -1){
            if(detailsTitle.value){
            Object.values(tasksListFolder)[z][tempIndex].title=detailsTitle.value
            }
            Object.values(tasksListFolder)[z][tempIndex].date=(!detailsDateInput.value && detailsTimeInput.value)? today:tempDate;
            Object.values(tasksListFolder)[z][tempIndex].time=tempTime;
            captionTime.innerHTML=`${detailsTimeInput.value? ",":""}${detailsTimeInput.value}`;
            captionDate.innerHTML=`${detailsDateInput.value? ",":""}${Object.values(tasksListFolder)[z][tempIndex].date}`;
            break
        }}}
})

reset.addEventListener("click", ()=>{
    captionTime.innerHTML="";
    captionDate.innerHTML="";
    detailsDateInput.value="";
    detailsTimeInput.value="";
    tempDate="";
    tempTime=""
for(let z=0;z<3;z++){
        tempIndex=Object.values(tasksListFolder)[z].findIndex(i=>i.id===tempTaskName.id);
        if(tempIndex !== -1){
            Object.values(tasksListFolder)[z][tempIndex].time=""
            Object.values(tasksListFolder)[z][tempIndex].date=""
            break
        }}})
