import { useState } from 'react'
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./style.css";
import './App.css'

function App() {
  

const [todos, setTodos] = useState([
    { id: 1, text: "Build With Aditya Swami", completed: false },
    
  ]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  return (
    <div className="app">
      <div className="todo-container">
        <div className="todo-header">
          <p className="todo-badge">Task Manager</p>
          <h1>My Todo List</h1>
          <p className="todo-subtitle">
            Small steps every day.
          </p>
        </div>

        <TodoForm onAddTodo={addTodo} />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </div>
    </div>
  );
}

export default App
