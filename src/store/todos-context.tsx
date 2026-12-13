import React from "react"
import { useState } from "react"

import Todo from "../models/Todo"

type TodosCxtObj = {
  items: Todo[];
  addTodo: (text: string) => void;
  removeTodo: (id: string) => void;
}

export const TodosContext = React.createContext<TodosCxtObj>({
    items: [],
    addTodo: () => {},
    removeTodo: (id: string) => {}
  }
)

const TodosContextProvider: React.FC<{children?: React.ReactNode}> = (props) => {
  const [todos, setTodos] = useState<Todo[]>([])
  const addTodoHandler = (text: string) => {
    const newTodo = new Todo(text)
    setTodos((prevState) => {
      return prevState.concat(newTodo)
    })
  }
  const removeTodoHandler = (todoId: string) => {
    setTodos((prevState) => {
      return prevState.filter((todo) => todo.id != todoId)
    })
  }
  const contextValue: TodosCxtObj = {
    items: todos, 
    addTodo: addTodoHandler,
    removeTodo: removeTodoHandler
  }
  return <TodosContext.Provider value={contextValue}>{props.children}</TodosContext.Provider>
}
export default TodosContextProvider