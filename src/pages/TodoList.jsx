import { useLoaderData } from "react-router"
import { getTodos } from "../api/api"
import TodoItem from "../component.jsx/todoItem"

const TodoList = () => {
  const data = useLoaderData()

  return (
    <div>
      <h1>Todos</h1>
      <ul className="list-disc ml-8 text-sm">
        {
          data.todos.map(todo => (
            <TodoItem key={todo.id} {...todo} />
          ))
        }
      </ul>
    </div>
  )
}

const loader = ({request: {signal}}) => {
  return getTodos({signal});
}

export const todoListRoute = {
  element: <TodoList />,
  loader
}