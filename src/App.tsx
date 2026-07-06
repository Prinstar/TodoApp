import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [todos, setTodos] = useState(['sing', 'dance', 'clean', 'clap'])
  const [inputText, setInputText] = useState("")
  const addTodo = (todo) => {
    const newTodos = [...todos, todo] 
    setTodos(newTodos)
  }
  console.log(inputText)
  

  return (
    <div>
    <div> Weekend To Do </div>
    <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)}/> 
    <button onClick={() =>{
      addTodo(inputText)
      setInputText("")
      
    }}
      >Add Todo</button>

    <ul> 

      {todos.map((item)=> (
        <li>
          {item}
        </li>
      ))}
    </ul>

    
   </div>
  )
}

export default App
