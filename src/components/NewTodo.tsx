import { useRef } from "react"

import styles from "./NewTodo.module.css"

const NewTodo: React.FC<{onAdd: (text: string) => void}> = (props) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const submitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const submittedText = inputRef.current!.value
    if (submittedText.trim().length === 0) {
      return
    }
    props.onAdd(submittedText)
  }

  return (
    <form onSubmit={submitHandler} className={styles.form}>
      <label htmlFor="text">Todo Text</label>
      <input type="text" id="text" ref={inputRef} />
      <button>Submit</button>
    </form>
  )
}
export default NewTodo;