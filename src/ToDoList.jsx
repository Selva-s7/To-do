import ToDoItem from "./ToDoItem";
function ToDoList({todos,onToggle,onDelete})
{
    if(todos.length==0)
    {
        return <p className="empty">Nothing here yet</p>
    }
    else
    {
        return(
            <ul className="todo-list">
               {todos.map((todo)=>(<ToDoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete}/>))} 
            </ul>
        )
    }
}
export default ToDoList
