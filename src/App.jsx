import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import AddToDoform from './AddToDoForm'
import ToDoList from './ToDoList'
function App() {
  const [todos,upDateTodos]=useState(()=>{
    const saved=localStorage.getItem('todos')
    return saved?JSON.parse(saved):[]
  })
  const [filter,setFilter]=useState('all');
  useEffect(()=>{localStorage.setItem('todos',JSON.stringify(todos))},[todos])
  const addToDo=(text)=>{upDateTodos([...todos,{id:Date.now(),text,completed:false}])}
  const visibleTodos=todos.filter((t)=>{
    if(filter==='active') return !t.completed
    if(filter==='completed') return t.completed
    return true
  })
  const toggleTodo=(id)=>{
    upDateTodos(todos.map((t)=>(t.id===id? {...t,completed:!t.completed}:t)))
  }
  const deleteToDo=(id)=>{
    upDateTodos(todos.filter((t)=>t.id!==id))
  }
  return(
    <div >
      <nav className='appHeader'>TO DO APP</nav>
      <AddToDoform onAdd={addToDo}/>

      <div className='filters'>
        <button onClick={()=>setFilter('all')} className={filter==='all'?'filbtn.active':'filbtn'}>ALL</button>
        <button onClick={()=>setFilter('active')} className={filter==='all'?'filbtn.active':'filbtn'}>ACTIVE</button>
        <button onClick={()=>setFilter('completed')}className={filter==='all'?'filbtn.active':'filbtn'}>COMPLETED</button>
      </div>
      <div>
        <ToDoList todos={visibleTodos} onToggle={toggleTodo} onDelete={deleteToDo}/>
      </div>
    </div>
  )
}

export default App
