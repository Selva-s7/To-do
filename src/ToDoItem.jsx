function ToDoItem({todo,onDelete,onToggle})
{
    return(
    <li className="todo-item">
        <input type="checkbox" value={todo.completed} onChange={()=>onToggle(todo.id)}/>
        <span style={{textDecoration:todo.completed?"line-through":"none"}}>{todo.text}</span>
        <button onClick={()=>onDelete(todo.id)} className="delete-btn">Delete</button>
    </li>
    )
}
export default ToDoItem