function Submit(event){
    if(event.key === 'Enter'){
        AddtoList();
    }
}
document.querySelector('.todo-button').addEventListener('click',()=>{
    AddtoList();
})
const todoList = [
    //{name:'Make dinner',
   // dueDate:'2022-12-22'
//}, {
  //  name:'Go to school',
  //  dueDate:'2022-12-28'}
  ];   
function shortenTodo(){
    let todoListHTML = '';
    for(let i=0; i<todoList.length; i++){
        const todoObject = todoList[i];
        //const name =todoObject.name;
        //const dueDate = todoObject.dueDate; 
        const {name,dueDate} = todoObject;
        const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button class
        ='Delete delete-button'>Delete</button>`
        todoListHTML +=html;
    }
    document.querySelector('.Visible').innerHTML = todoListHTML;
// We have to display the code on the page before we can delete the List
// QuerySelector only gives us the first delete button so we can't use it because we need to generate multiple delete button for dissfernt to do list
//Instead we use querySelectorAll
    document.querySelectorAll('.delete-button').
    // Value in the list(DeleteButton)
    //index(2nd parameter = i)
    forEach((deleteButton,i)=>{
        deleteButton.addEventListener('click',()=>{
            todoList.splice(i,1)
            shortenTodo();
        }) 
    })
    
}

function AddtoList(){
    input = document.querySelector('.input');
    const name = input.value;

    const date = document.querySelector('.date');
    const dueDate = date.value;

    todoList.push({
        name,
        dueDate
    });  
    input.value = '';
    shortenTodo();
}