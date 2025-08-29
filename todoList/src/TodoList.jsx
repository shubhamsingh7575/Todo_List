import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import "./todo.css"; 

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "sample task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTodos) => {
      return [...prevTodos, { task: newTodo, id: uuidv4(), isDone: false }];
    });
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  let markAsDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            isDone: true,
          };
        } else {
          return todo;
        }
      })
    );
  };

  let markAllDone = () => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        return {
          ...todo,
          isDone: true,
        };
      })
    );
  };

  return (
    <div className="todo-container">
      <h2 className="title">📝 Todo List</h2>
      <input
        type="text"
        placeholder="Add a new task"
        value={newTodo}
        onChange={updateTodoValue}
        className="todo-input"
      />
      <button onClick={addNewTask} className="btn add-btn">
        Add Task
      </button>

      <hr className="divider" />
      <h4 className="subtitle">Tasks To Do</h4>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span
              className={`todo-text ${todo.isDone ? "done" : ""}`}
            >
              {todo.task}
            </span>
            <div className="actions">
              <button onClick={() => deleteTodo(todo.id)} className="btn delete-btn">
                Delete
              </button>
              <button onClick={() => markAsDone(todo.id)} className="btn done-btn">
                Mark As Done
              </button>
            </div>
          </li>
        ))}
      </ul>

      <button onClick={markAllDone} className="btn mark-all-btn">
        Mark All Done
      </button>
    </div>
  );
}
