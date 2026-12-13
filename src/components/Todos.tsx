import React from 'react'
import Todo from "../models/Todo"
import TodoItem from "./TodoItem"

const Todos: React.FC<{items: Todo[]}> = (props) => {
  return (
    <>
      <ul>
        {props.items.map((el) => {
          return <TodoItem text={el.text} key={el.id} />
        })}
      </ul>
    </>
  )
}

export default Todos