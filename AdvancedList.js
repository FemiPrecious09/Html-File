function Submit(){
    if(event.key === 'Enter'){
        AddtoList();
    }
}
const todoList = [
    //{name:'Make dinner',
   // dueDate:'2022-12-22'
//}, {
  //  name:'Go to school',
  //  dueDate:'2022-12-28'}
  ];
  
function shortenTodo(){   
    let todoListHTML = '';
    todoList.forEach((todoObject, index)=>{
        const {name,dueDate} = todoObject;
        const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button onclick="
            todoList.splice(${index},1)
            shortenTodo();
        " class
        ='Delete'>Delete</button>`
        todoListHTML +=html;
    })
    document.querySelector('.Visible').innerHTML = todoListHTML;
}  
//Using ForLoop
/*function shortenTodo(){
    let todoListHTML = '';
    for(let i=0; i<todoList.length; i++){
        const todoObject = todoList[i];
        //const name =todoObject.name;
        //const dueDate = todoObject.dueDate; 
        const {name,dueDate} = todoObject;
        const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button onclick="
            todoList.splice(${i},1)
            shortenTodo();
        " class
        ='Delete'>Delete</button>`
        todoListHTML +=html;
    }
    document.querySelector('.Visible').innerHTML = todoListHTML;
}*/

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