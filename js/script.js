const todoList = document.getElementById('todo_list');

const todos = []

const handleAddToDo =()=> {
    const todo = document.getElementById("todo").value
    todos.push(todo)
   

    
    todoList.innerHTML=todos.map(t=>`<div><input type="checkbox" name="todo" id="">${todo} <button>Clear</button></div>`);



}