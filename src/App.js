import React, { useState } from 'react';
import './App.css';

function TodoForm() {
  const [input, setInput] = useState('');
  const [listTodo, setListTodo] = useState([]);
  const [isInvalid, setIsInvalid] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') {       
      setIsInvalid(true);
      return;
    }
    setListTodo([...listTodo, { id: Date.now(), text: input, isCompleted: false }]);
    setInput('');
    setIsInvalid(false);
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    if (e.target.value.trim() !== '') {
      setIsInvalid(false);
    }
  };

  const toggleTodoCompletion = (id) => {
    setListTodo(
      listTodo.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  };

  const deleteListTodo = (id) => {
    setListTodo(listTodo.filter((item) => item.id !== id));
  };


  return (
    <div className="app">
      <header className="header">
        <h1>ToDo App</h1>
      </header>
      <div className="input-container">
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            value={input}
            className={isInvalid ? 'invalid-input' : ''}
            onChange={handleChange}
            placeholder="Your todo..."
          />
          <button type="submit">Submit</button>
        </form>
      </div>
      <ul>
        {listTodo.map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              id={`checkbox-{item.id}`}
              checked={item.isCompleted}
              onChange={() => toggleTodoCompletion(item.id)}
            />
            <label todo={`checkbox-{item.id}`} style={{ textDecoration: item.isCompleted ? 'line-through' : 'none' }}>
              {item.text}
            </label>
            <button onClick={() => deleteListTodo(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TodoForm;

