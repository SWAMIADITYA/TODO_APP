import React, { useState } from "react";

const TodoForm = ({ onAddTodo }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return;

    onAddTodo(trimmed);
    setText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todoInput" className="sr-only">
        Add a new task
      </label>

      <div className="todo-form-row">
        <input
          id="todoInput"
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={100}
        />
        <button type="submit" className="todo-add-btn">
          Add
        </button>
      </div>
    </form>
  );
};

export default TodoForm;