import { useState } from "react"
function AddToDoForm({onAdd})
{
    const [text,setText]=useState("")
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(text.trim()==="")
            return
        onAdd(text.trim())
        setText("")
    }
   return(<form onSubmit={handleSubmit} className="todo-form">
        <input type="text" value={text} onChange={(e)=>setText(e.target.value)} placeholder="ENTER THE TASK"/>
        <button type="submit">ADD</button>
   </form>)
}
export default AddToDoForm
