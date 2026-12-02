import './App.css'
import { useState } from 'react'
import AddToDoform from './AddToDoForm'
function App() {
  const [todos,UpdateToDos]=useState([]);
  const updateList=(e)=>
  {   e.preventDefault();
      UpdateToDos(todos+e.target.value)
      
  }
  return (
    <AddToDoform onAdd={updateList} add={onAdd}/>
  )
}

export default App
