import Todos from "./components/Todos"
import Todo from "./models/Todo"

function App() {
  const todos = [
    new Todo("Learn React"),
    new Todo("Learn Typescript")
  ]
  return (
    <>
      <Todos items={todos} />
    </>
  )
}

export default App
