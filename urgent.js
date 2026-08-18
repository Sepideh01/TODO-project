const back=document.getElementById("back");
const menuButton=document.getElementById("menu-button");
const select=document.getElementById("select");
const showHideCompleteded=document.getElementById("show-hide-completed");
const add=document.getElementById("add");
const tasks=document.getElementById("tasks");
const subMenu=document.querySelector(".sub-menu");
const done=document.getElementById("done");
const addDiv=document.querySelector(".add-div");
const bottomMenu=document.querySelector(".bottom-menu");
const transfer=document.getElementById("transfer");
const trash=document.getElementById("trash");
const complete=document.getElementById("complete");
const show=document.querySelector(".show");
const hide=document.querySelector(".hide")

let tasksList=[];
let deleted=[];

update();

menuButton.addEventListener("click",()=>{
    subMenu.classList.remove("hidden");
})

back.addEventListener("click",()=>{
    localStorage.setItem("reminders",JSON.stringify(tasksList));
    localStorage.setItem("deletedTask",JSON.stringify(deleted));
})

add.addEventListener("click", ()=>{
    const html=` <div class="task">
            <input type="checkbox" class="checkbox" disabled/>
            <input type="text" class="task-title" id="${Date.now()}"/>
        </div>`
        tasks.insertAdjacentHTML("beforeend", html);
    addDiv.classList.add("hidden");
    menuButton.classList.add("hidden");
    done.classList.remove("hidden");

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

/* در صورت خالی بودن task اون خط بسته بشه و دکمه done غیر فعال باشه*/
    if(!tasks.children.length){
        return
    }
    else{
        const lastElement=tasks.lastElementChild.lastElementChild;
        if(!lastElement.contains(e.target) && !add.contains(e.target) && !lastElement.value){
            tasks.lastElementChild.remove();
            addDiv.classList.remove("hidden");
            done.classList.add("hidden");
            done.disabled=true;
            menuButton.classList.remove("hidden");
        }

/* در صورت کلیک کردن checkbox اون خط hidden بشه*/
       /* if(e.target.checked && e.target.matches(".checkbox") && bottomMenu.classList.contains("hidden")){
        setTimeout(()=>{
            const purpose=e.target.parentElement;
            purpose.classList.add("hidden");
            const index=tasksList.findIndex(j=>j.id === purpose.lastElementChild.id)
            tasksList[index].finish=true;
        },100)
      }*/
    }

})

document.addEventListener("input",(e)=>{
        done.disabled = !e.target.value;
})

done.addEventListener("click",()=>{
    if(show.classList.contains("hidden")){
        completedTasks();
    }
    done.classList.add("hidden");
    addDiv.classList.remove("hidden");
    menuButton.classList.remove("hidden");
    [...tasks.children].forEach(i=>{
        i.firstElementChild.disabled=false
        i.lastElementChild.disabled=false})
    }
)

select.addEventListener("click",()=>{
    subMenu.classList.add("hidden");
    addDiv.classList.add("hidden");
    bottomMenu.classList.remove("hidden");
    menuButton.classList.add("hidden");
    done.classList.remove("hidden");
    done.disabled=false;
    if(tasks.children.length){
        trash.disabled=false;
        transfer.disabled=false;
        complete.disabled=false;
        [...tasks.children].forEach(i=>{i.lastElementChild.disabled=true
                                        i.firstElementChild.checked=false}
        )
    }
})

transfer.addEventListener("click",()=>{

})

trash.addEventListener("click",()=>{
    [...tasks.children].forEach(i=>{
        if(i.firstElementChild.checked){
            deleted.push({
            title:i.lastElementChild.value,
            finish:false,
            date:"",
            time:"",
            id:i.lastElementChild.id
         });
         const index=tasksList.findIndex(j=>j.id === i.lastElementChild.id)
         if(index!== -1){
            tasksList.splice(index,1)
         }
        i.remove();
        }
})
})
complete.addEventListener("click",()=>{
    [...tasks.children].forEach(i=>{
        if(i.firstElementChild.checked){
            const index=tasksList.findIndex(j=>j.id === i.lastElementChild.id)
            tasksList[index].finish=true;
            i.remove();
        }
})
})

 /* در صورت کلیک شدن هرجایی از صفحه تابع update رو اجرا کن که در آنجا چک میکنه ایا input ای تغییر کرده یا نه*/
tasks.addEventListener("change",(e)=>{
        const purpose=e.target.parentElement;
        const exist=tasksList.findIndex(j=>j.id===purpose.lastElementChild.id)
/* اگر از قبل بود حالا چک کن کدوم INPUT  تغییر کرده*/
        if(exist !== -1){
                if(e.target.matches(".checkbox") && e.target.checked && bottomMenu.classList.contains("hidden")){
                    setTimeout(()=>{
                    purpose.classList.add("hidden");
                    const index=tasksList.findIndex(j=>j.id === purpose.lastElementChild.id)
                    tasksList[index].finish=true;
                },100)
                }else{
                    tasksList[exist].title=purpose.lastElementChild.value;
                }
            }
/*اگر ورودی جدیده*/
        else{
                tasksList.push({
                title:e.target.value,
                finish:false,
                date:"",
                time:"",
                id:e.target.id
         })
        }
})

function update(){
    tasksList=JSON.parse(localStorage.getItem("reminders")) || []
    deleted=JSON.parse(localStorage.getItem("deletedTask")) || []
uncompletedTasks()
}
console.log(tasksList)
console.log(deleted);

showHideCompleteded.addEventListener("click",()=>{
    if(hide.classList.contains("hidden")){
        completedTasks();
    }else{
        uncompletedTasks();
    }
})

function uncompletedTasks(){
    tasks.innerHTML="";
    tasksList.forEach(i=>{
        if(i.finish===false){
        const html=` <div class="task">
            <input type="checkbox" class="checkbox">
            <input type="text" class="task-title" id="${i.id}" value="${i.title}"/>
        </div>`
        tasks.insertAdjacentHTML("beforeend", html);
}})
}

function completedTasks(){
    tasks.innerHTML="";
    tasksList.forEach(i=>{
        const html=` <div class="task">
            <input type="checkbox" class="checkbox" ${i.finish ? "checked" : ""}/>
            <input type="text" class="task-title" id="${i.id}" value="${i.title}"/>
        </div>`
        tasks.insertAdjacentHTML("beforeend", html);
    })
    subMenu.classList.add("hidden");
    menuButton.classList.remove("hidden");
    show.classList.add("hidden");
    hide.classList.remove("hidden");
}
