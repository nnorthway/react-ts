import { useContext } from "react"

import { TodosContext } from "../store/todos-context.tsx"

import React from 'react'
import TodoItem from "./TodoItem"
import styles from "./Todos.module.css"

const Todos: React.FC = () => {
  const todosCxt = useContext(TodosContext)
  return (
    <>
      <ul className={styles.todos}>
        {todosCxt.items.map((el) => {
          return <TodoItem 
            text={el.text} 
            key={el.id} 
            id={el.id} 
            removeHandler={todosCxt.removeTodo.bind(null, el.id)} />
        })}
      </ul>
    </>
  )
}

export default Todos