import React from 'react'
import Todo from "../models/Todo"
import TodoItem from "./TodoItem"
import styles from "./Todos.module.css"

const Todos: React.FC<{items: Todo[], onRemove: (id: string) => void}> = (props) => {
  return (
    <>
      <ul className={styles.todos}>
        {props.items.map((el) => {
          return <TodoItem text={el.text} key={el.id} id={el.id} removeHandler={props.onRemove.bind(null, el.id)} />
        })}
      </ul>
    </>
  )
}

export default Todos