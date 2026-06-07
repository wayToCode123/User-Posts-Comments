
const TodoItem = ({ completed, todo}) => {
  return (
    <li className={completed ? "line-through" : ""}>
      {todo}
    </li>
  );
};

export default TodoItem;
