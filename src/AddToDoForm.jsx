
import { useState } from "react"
function AddToDoForm({add})
{
    const [task,updateTask]=useState("")
    return(
        <form action="#" onSubmit={add}>
            <label htmlFor="Todo">Enter task:</label>
            <input type="text" id="Todo" value={task}/>
            <button type="submit">Submit</button>
        </form>
    )
}
export default AddToDoForm
