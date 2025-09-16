import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/todoSlice";

function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <ul className="todo-list-ul"> {/* Updated className */}
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="todo-list-item" // Updated className
        >
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            className={`todo-text ${todo.completed ? "completed" : ""}`} // Updated className
          >
            {todo.text}
          </span>
          <button
            onClick={() => dispatch(deleteTodo(todo.id))}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
