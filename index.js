console.log("jai shree ram");


let newTask = document.querySelector("#new-btn")

let form = document.querySelector(".form")

let cancelBtn = document.querySelector(".cancel-btn")

let inputTitle = document.getElementById("input-title")

let inputSummery = document.getElementById("input-summery")

let createTask = document.querySelector(".create-task")

let ul = document.querySelector("ul")

let NoTask = document.querySelector(".no-task")

let toggleBtn = document.querySelector("#toggle-btn")

let body = document.querySelector("body")


newTask.addEventListener("click", () => {

    form.style.display = "block"

})


cancelBtn.addEventListener("click", () => {
    form.style.display = "none"

})

createTask.addEventListener("click", () => {


    let taskTitle = inputTitle.value

    let taskSummery = inputSummery.value


    let li = document.createElement("li")

    li.innerHTML = `
    
    <div class="content">
    <h3>${taskTitle}</h3>
    <p>${taskSummery}</p>
    </div>
    <button class="delete-btn" id="delete-btn"><i class="fa fa-trash" aria-hidden="true"></i></button>
    
    `


    if (taskTitle != "" && taskSummery != "") {

        ul.appendChild(li)
        NoTask.style.display = "none"
    }

    else {
        alert("Please Fill Task And Summery")
    }

    console.log(ul);

    form.style.display = "none"

    inputTitle.value = ""
    inputSummery.value = ""


})

// Delete button ke liye event delegation
ul.addEventListener("click", (e) => {
    if (e.target.closest(".delete-btn")) {
        e.target.closest("li").remove()
        console.log("Task deleted!")
    }
})


let css = document.querySelector(".toggle-css")


toggleBtn.addEventListener("click", () => {

   

    if (css.getAttribute("href") === "./index.css") {
        css.setAttribute("href","./darkCss.css")
        console.log(css);
        
    }
    else{
       css.setAttribute("href","./index.css")
       console.log(css);
       
    }
  
})





