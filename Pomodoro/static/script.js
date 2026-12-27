
let btnFocus = document.querySelector(".pomodoro");
let btnShortBreak = document.querySelector(".short_break");
let btnLongBreak = document.querySelector(".long_break");
let btnReset = document.querySelector(".Reset")
let sessionSound = document.getElementById("sessionSound")

function playSessionSound() {
    sessionSound.currentTime = 0;

    sessionSound.play().catch(error => {
        console.error("Audio playback failed:", error);
    });
}

const buttons = document.querySelectorAll(".mode-btn");

let btnStart = document.querySelector(".Start")

let focusCount = 0;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
    });
});

let seconds = 0;
let minutes = 25;
let time;

btnStart.onclick = function(){

    if (time) {
        clearInterval(time);
        time = null;
        btnStart.textContent = "Start";

    } else {
        btnStart.textContent = "Pause";
         time = setInterval(function(){

        if (minutes === 0 && seconds === 0){
            clearInterval(time)
            time = null;
            playSessionSound();

            if(btnFocus.classList.contains("active")){
                focusCount++;
                localStorage.setItem("focusCount", focusCount)

                if(focusCount < 3){
                    btnShortBreak.click();
                    btnStart.click()
                }
                if(focusCount === 3){
                    btnLongBreak.click();
                    btnStart.click()
                }
                
            } else if(btnShortBreak.classList.contains("active")){
                btnFocus.click();
                btnStart.click()

            } else if(btnLongBreak.classList.contains("active")){
                    focusCount = 0;
                    localStorage.setItem("focusCount", focusCount)
                    btnFocus.click();
                    btnStart.click()
                }
        
            return;
        }
        if (seconds === 0){
            minutes -= 1;
            seconds = 59
        }else {
            seconds -= 1
        }

        localStorage.setItem("minutes", minutes);
        localStorage.setItem("seconds", seconds);

        let displaySeconds = seconds.toString().padStart(2, "0");
        let displayMinutes = minutes.toString().padStart(2, "0");
        
        document.querySelector(".Timer").textContent = displayMinutes + ":" + displaySeconds;
    },1000)
 
    }


}


btnShortBreak.onclick = function(){
    minutes = 5
    seconds = 0;
    document.querySelector(".Timer").textContent = "05:00";
    if (time) {
    clearInterval(time);
    time = null;
}
    localStorage.setItem("mode", "shortbreak")
}


btnLongBreak.onclick = function(){
    minutes = 10;
    seconds = 0;
    document.querySelector(".Timer").textContent = "10:00";
    
    if(time){
        clearInterval(time)
        time = null;
    }
    localStorage.setItem("mode", "longbreak")
}


btnFocus.onclick = function(){
    minutes = 25;
    seconds = 0;

    document.querySelector(".Timer").textContent = "25:00";

    if(time){
        clearInterval(time)
        time = null;
    }
    localStorage.setItem("mode", "focus")
    }


btnReset.onclick = function(){
    clearInterval(time); // Stop The Timer
    time = null; // Delete ID Timer

    seconds = 0; // vacate Second Is 0
    minutes = 25; // vacate Minutes Is 25
    focusCount = 0;
    localStorage.setItem("focusCount", focusCount)

    btnLongBreak.classList.remove("active")
    btnShortBreak.classList.remove("active")
    btnFocus.classList.add("active")

    localStorage.setItem("minutes", minutes)
    localStorage.setItem("seconds", seconds)

    document.querySelector(".Timer").textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    localStorage.setItem("mode", "focus")

}


window.onload = function(){
    minutes = localStorage.getItem("minutes")
    seconds = localStorage.getItem("seconds")
    focusCount = Number(localStorage.getItem("focusCount"))

    let savedMinutes = localStorage.getItem("minutes")

    if (savedMinutes === null){
    minutes = 25;
    seconds = 0;
    }else{
    minutes = Number(localStorage.getItem("minutes"))
    seconds = Number(localStorage.getItem("seconds"))

    }

    let getMode = localStorage.getItem("mode")

    btnFocus.classList.remove("active");
    btnShortBreak.classList.remove("active");
    btnLongBreak.classList.remove("active");

    if (getMode === "focus"){
        btnFocus.classList.add("active")
    }else if(getMode === "shortbreak"){
        btnShortBreak.classList.add("active")
    }else if(getMode === "longbreak"){
        btnLongBreak.classList.add("active")
    }

    document.querySelector(".Timer").textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    
    let savedBackground = localStorage.getItem("Background");
    if (savedBackground){
        document.body.style.background = savedBackground;
    }

    let savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        document.body.id = savedTheme;
    }


    let getAllTasks = JSON.parse(localStorage.getItem("tasks") || "[]")

    getAllTasks.forEach(myTask => {
        getIconEdit.style.display = 'none'
        let LI = document.createElement("li")
        let taskContent = document.createElement("span")
        let iconDelete = document.createElement("span")
        let iconEdit = document.createElement("span")

        let iconCompleted = document.createElement("span");
        let taskCheck = document.createElement("input");

        taskCheck.type = "checkbox";
        taskCheck.className = "Completed";

        taskCheck.addEventListener("change", function(){
            if(taskCheck.checked && taskContent.textContent === textTask.textContent){

                let allTasks = UL.querySelectorAll(".task-item")
                let nextTask = Array.from(allTasks).find(task => {
                    return task !== LI && !task.querySelector(".Completed").checked;
                });

                if (nextTask){
                    textTask.textContent = nextTask.querySelector(".task-text").textContent;
                    getIconEdit.style.display = "none";
                }else{
                    textTask.textContent = defaultTaskText;
                    getIconEdit.style.display = "block";
                }

            }else if(!taskCheck.checked){
                    textTask.textContent = taskContent.textContent;
                    getIconEdit.style.display = "none";
            }
            saveTasks();
        });

        iconCompleted.appendChild(taskCheck);

        taskContent.textContent = myTask.text;
        taskCheck.checked = myTask.completed;

        let IDel = document.createElement("i")
        let IEdit = document.createElement("i")

        LI.className = "task-item"
        taskContent.className = "task-text"
        IDel.className = "fa-solid fa-trash Delete"
        IEdit.className = "fa-solid fa-pen Edit"

        iconDelete.appendChild(IDel)
        iconEdit.appendChild(IEdit)

        LI.appendChild(iconCompleted);
        LI.appendChild(taskContent)
        LI.appendChild(iconDelete)
        LI.appendChild(iconEdit)
        UL.appendChild(LI)


        iconDelete.onclick = function(){
        LI.remove()
        
        if (UL.children.length){
            textTask.textContent = UL.querySelector(".task-text").textContent 
        }else{
            textTask.textContent = defaultTaskText
            getIconEdit.style.display = "block"
        }
        saveTasks()
    }

    iconEdit.onclick = function(){
        if (LI.querySelector(".Completed").checked === true){
                return;
            }

        MaximumlimitOnEdit.textContent = "";
        MyInputEdit.value = taskContent.textContent;
        boxEditTask.classList.add("show")

        btnSave.onclick = function(){
            if (MyInputEdit.value.trim() === ""){
                return;
            }
            if (MyInputEdit.value.trim().length > 25){
                MaximumlimitOnEdit.textContent = "Unfortunately, you cannot exceed the 25-character limit.";
                return;
            }

            taskContent.textContent = MyInputEdit.value;
            textTask.textContent = taskContent.textContent;

            saveTasks()
            boxEditTask.classList.remove("show")
        }


        btnCancel.onclick = function(){
            boxEditTask.classList.remove("show");
        }
    }
            LI.addEventListener("click", function(event){
            if (LI.querySelector(".Completed").checked === true){
                return;
            }
            
            if (event.target.closest(".Delete, .Edit, .Completed")) {
                return;
            }

                textTask.textContent = taskContent.textContent;
                saveTasks()

            });

    })

    if (getAllTasks.length > 0) {
    getIconEdit.style.display = "none";

    let savedTask = localStorage.getItem("currentTask");

    let selectedTask = getAllTasks.find(task => task.text === savedTask);

    if (selectedTask) {
        textTask.textContent = selectedTask.text;
    } else {
        textTask.textContent = getAllTasks[0].text;
    }

    let nextPendingTask = getAllTasks.find(task => {
        return !task.completed
    })
    if(nextPendingTask){
        textTask.textContent = nextPendingTask.text
        getIconEdit.style.display = "none"
    }else{
        textTask.textContent = defaultTaskText;
        getIconEdit.style.display = "block"
    }
}
}


window.addEventListener("beforeunload", function(){
    localStorage.setItem("minutes", minutes)
    localStorage.setItem("seconds", seconds)
});



// Colors Background


// Get  Buttons Themes
let btnThemes = document.querySelector(".Themes")
let themePanel  = document.querySelector(".theme-panel")
let btnClose = document.querySelector(".close")


// Get Buttons Tasks
let btnTasks = document.querySelector(".Tasks")
let btnCloseTask = document.querySelector(".closeTask")
let taskBox = document.querySelector(".task-box")

let UL = document.createElement("ul");
UL.className = "tasks-list"
taskBox.appendChild(UL)

let btnInputTask = document.querySelector(".inputTask")
let btnAddTask = document.querySelector(".addTask")
let getIconEdit = document.querySelector(".editTask")
let textTask = document.querySelector(".textTask")
let boxEditTask = document.querySelector(".edit-overlay")
let closeBoxEdit = document.querySelector(".closeBoxEdit")
let MyInputEdit = document.querySelector(".MyInput")
let btnSave = document.querySelector(".btnSave")
let btnCancel = document.querySelector(".btnCancel")

let defaultTaskText = "What task will you be working on?"

let Maximumlimit = document.querySelector(".maximumlimit")
let MaximumlimitOnEdit = document.querySelector(".edit-limit-message")

Maximumlimit.textContent = "";
MaximumlimitOnEdit.textContent = "";

addEventListener("input",function(){
    if(btnInputTask.value.trim().length <= 25){
        Maximumlimit.textContent = ""
    }
})


btnThemes.onclick = function () {
    taskBox.classList.remove("show");
    themePanel.classList.toggle("show");
};

btnClose.onclick = function () {
    themePanel.classList.remove("show");
};



// Tasks
btnTasks.onclick = function () {
    themePanel.classList.remove("show");
    taskBox.classList.toggle("show");
};

btnCloseTask.onclick = function () {
    taskBox.classList.remove("show");
};

let buttonsColors = document.querySelectorAll(".theme-color");


buttonsColors.forEach(button => {
    button.addEventListener("click", function(){
        console.log("Theme clicked:", button.id);

        document.body.style.background = getComputedStyle(button).background;

        let btnParentColor = document.querySelectorAll(".parentColor");

        btnParentColor.forEach(parent => {
            parent.style.border = "none";
        });

        let parentColor = button.closest(".parentColor");
        parentColor.style.border = "2px solid white";
        document.body.id = button.id;
        localStorage.setItem("theme", button.id);

        localStorage.setItem("Background", getComputedStyle(button).background);
    });
});


getIconEdit.onclick = function(){
    taskBox.classList.toggle("show")
}


btnAddTask.onclick = function(){
    if (btnInputTask.value.trim().length > 25){
        Maximumlimit.textContent = "Unfortunately, you cannot exceed the 25-character limit.";
        return;
        
    }
    

    if (btnInputTask.value.trim() === ""){
    return;
    }else{
        
        getIconEdit.style.display = 'none'

        let LI = document.createElement("li")
        LI.className = "task-item"

        let iconDelete = document.createElement("span")
        let iconEdit = document.createElement("span")
        let taskContent = document.createElement("span")
        let iconCompleted = document.createElement("span");
        let taskCheck = document.createElement("input");

        taskCheck.addEventListener("change", function(){
            if(taskCheck.checked && taskContent.textContent === textTask.textContent){

                let allTasks = UL.querySelectorAll(".task-item")
                let nextTask = Array.from(allTasks).find(task => {
                    return task !== LI && !task.querySelector(".Completed").checked;
                });

                if (nextTask){
                    textTask.textContent = nextTask.querySelector(".task-text").textContent;
                    getIconEdit.style.display = "none";
                }else{
                    textTask.textContent = defaultTaskText;
                    getIconEdit.style.display = "block";
                }

            }else if(!taskCheck.checked){
                    textTask.textContent = taskContent.textContent;
                    getIconEdit.style.display = "none";
            }
            saveTasks();
        });

        taskCheck.type = "checkbox";
        taskCheck.className = "Completed";

        taskContent.textContent = btnInputTask.value;

        LI.addEventListener("click", function(event){
            if (LI.querySelector(".Completed").checked === true){
                return;
            }
            
            if (event.target.closest(".Delete, .Edit, .Completed")) {
                return;
            }

                textTask.textContent = taskContent.textContent;
                saveTasks()

            });
        taskContent.className = "task-text"

        textTask.textContent = btnInputTask.value
        btnInputTask.value = ""


        let IDel = document.createElement("i")
        let IEdit = document.createElement("i")
        
        IDel.className = "fa-solid fa-trash Delete"
        IEdit.className = "fa-solid fa-pen Edit"

        iconDelete.appendChild(IDel)
        iconEdit.appendChild(IEdit)
        iconCompleted.appendChild(taskCheck)

        LI.appendChild(iconCompleted)
        LI.appendChild(taskContent)
        LI.appendChild(iconDelete)
        LI.appendChild(iconEdit)

        

    iconDelete.onclick = function(){
        LI.remove();

        if (UL.children.length) {
            textTask.textContent = UL.querySelector(".task-text").textContent;
        } else {
            textTask.textContent = defaultTaskText;
            getIconEdit.style.display = "block";
        }

        saveTasks();
    }

    iconEdit.onclick = function(){
        if (LI.querySelector(".Completed").checked === true){
                return;
            }

        MaximumlimitOnEdit.textContent = "";
        MyInputEdit.value = taskContent.textContent;
        boxEditTask.classList.add("show")

        btnSave.onclick = function(){
            if (MyInputEdit.value.trim() === ""){
                return;
            }
            if (MyInputEdit.value.trim().length > 25){
                MaximumlimitOnEdit.textContent = "Unfortunately, you cannot exceed the 25-character limit.";
                return;
            }

            taskContent.textContent = MyInputEdit.value;
            textTask.textContent = taskContent.textContent;

            saveTasks()
            boxEditTask.classList.remove("show")
        }


        btnCancel.onclick = function(){
            boxEditTask.classList.remove("show");
        }

    }

        UL.appendChild(LI)
        saveTasks()

}
}


MyInputEdit.addEventListener("input", function(){
    if(MyInputEdit.value.trim().length <= 25){
        MaximumlimitOnEdit.textContent = "";
    }
});


closeBoxEdit.addEventListener("click" , function(){
        boxEditTask.classList.toggle("show")


})

// Local Storage

function saveTasks(){

    let allTasks = document.querySelectorAll(".task-item");

    let tasksArray = Array.from(allTasks).map(task => {
        return {
            text: task.querySelector(".task-text").textContent,
            completed: task.querySelector(".Completed").checked
        };
    });

    localStorage.setItem("tasks", JSON.stringify(tasksArray));
    localStorage.setItem("currentTask", textTask.textContent);
}