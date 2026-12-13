import { useState } from "react"

import Todos from "./components/Todos"
import Todo from "./models/Todo"
import NewTodo from "./components/NewTodo"

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const addTodoHandler = (text: string) => {
    const newTodo = new Todo(text)
    setTodos((prevState) => {
      return prevState.concat(newTodo)
    })
  }
  return (
    <>
      <NewTodo onAdd={addTodoHandler} />
      <Todos items={todos} />
    </>
  )
}

export default App
