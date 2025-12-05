
const TodoList = [{
  todoName : 'Go to school',
  todoDate : '02-10-2024'
},
{
  todoName : 'Watch Videos on Youtube',
  todoDate : '08-10-2024'
}];
function shortenTodo(){
  let todoListHTML = ''
  TodoList.forEach((Todo, index)=>{
    const {todoName, todoDate} = Todo;
    html =`
    <div class="grid">
      <div>${todoName}</div>
      <div>${todoDate}</div>
      <button class="delete js-delete" onclick="
        TodoList.splice(${index},1)
      ">Delete</button>
    </div>
    `
    todoListHTML+=html;
  })
  document.querySelector('.make-visible').innerHTML = todoListHTML;
}

function addToList(){
  const todoName = document.querySelector('.js-todo-name').value;
  const todoDate = document.querySelector('.js-todo-date').value;
  TodoList.push({
    todoName,
    todoDate
  })
  shortenTodo()
}
const button = document.querySelector('.js-add-button');
button.addEventListener('click', ()=>{
  addToList();
})