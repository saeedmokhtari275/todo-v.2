const inputValue = document.getElementById("taskInput");
const btnValue = document.getElementById("addBtn");
const listUl = document.getElementById("ul-list");
const filterBtn = document.querySelectorAll(".filter-btn");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const activeCount = document.getElementById("activeCount");

let todos = [];
let visibleTodos = todos;
let currentFilter = "all";

function createList () {
    if(!inputValue.value) return null;
    if(editTask !== null) return editeResalt();
    const newTodo = {
        id: Date.now(),
        title: inputValue.value,
        isChecked: false
    }
    todos.push(newTodo)
    applyFilter ()
    console.log(currentFilter)

}

function renderValue (e) {
    let resalt = "";
    visibleTodos.forEach(t => {
        resalt += `
        <li>
        <input type="checkbox" class="checkbox_status" data-checked-id=${t.id} ${t.isChecked ? "checked": ""}>
        ${t.title}
        <button class="edite__btn" data-edit-id=${t.id}>✏️</button>
        <button class="delete__btn" data-delet-id=${t.id}>🗑️</button>
        </li>`
    })
    listUl.innerHTML = resalt;
    inputValue.value = "";



    const editBtn = [...document.querySelectorAll(".edite__btn")];
    editBtn.forEach(btn => btn.addEventListener("click", editeTask))

    const deletBtn = [...document.querySelectorAll(".delete__btn")];
    deletBtn.forEach(btn => btn.addEventListener("click", removeTask))

    const inputCheckBox = [...document.querySelectorAll(".checkbox_status")];
    inputCheckBox.forEach(btn => btn.addEventListener("change", changeInput))
}
let editTask = null;
function editeTask (e) {
    let idEditTask = Number(e.target.dataset.editId);
    editTask = todos.find(t => t.id === idEditTask)
    inputValue.value = editTask.title;
    btnValue.innerText = "save❤️"
}
function editeResalt(){
    editTask.title = inputValue.value;
    btnValue.innerText = "➕ افزودن"
console.log(editTask)
applyFilter ()
}
function changeInput (e) {
    const idTask = Number(e.target.dataset.checkedId);
    const findIdTask = todos.find(t => t.id === idTask);
    findIdTask.isChecked = !findIdTask.isChecked
    applyFilter ()
}
function checkedFilter (e) {
    const statusUi = e.target.dataset.filter;
    currentFilter = statusUi;
    editTask = null;
    applyFilter ()
}
function applyFilter () {
    switch(currentFilter){
        case 'completed':
            visibleTodos = todos.filter(t=> t.isChecked)
            renderValue()
        break;
        case 'active':
            visibleTodos = todos.filter(t=> !t.isChecked)
            renderValue()
        break;
        default:
            visibleTodos = todos;
            renderValue()
    }
    calculate ();
}
function removeTask (e) {
    const idTask = Number(e.target.dataset.deletId);
// let visibleTodos = todos;
    todos = todos.filter(t => t.id !== idTask);
    visibleTodos = todos;
    console.log(visibleTodos);
    console.log(todos);
    applyFilter ()
}
function calculate () {
    totalCount.innerText = todos.length;
    completedCount.innerText = todos.filter(t => t.isChecked === true).length
    activeCount.innerText = todos.filter(t => t.isChecked === false).length
}
btnValue.addEventListener("click", createList);
inputValue.addEventListener("keydown", function(e){e.key === "Enter"? createList() : ""})
filterBtn.forEach(btn => btn.addEventListener("click", checkedFilter))