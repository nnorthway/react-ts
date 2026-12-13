import styles from "./TodoItem.module.css"
const TodoItem: React.FC<{text: string, id: string, removeHandler: () => void}> = (props) => {
  return (
    <li className={styles.item} onClick={props.removeHandler}>{props.text}</li>
  )
}

export default TodoItem