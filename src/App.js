import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const todoKey = "reactTodo";

  const [listTodo, setListTodo] = useState(() => {
    const stored = localStorage.getItem(todoKey);
    return stored ? JSON.parse(stored) : [];
  });

  const [input, setInput] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);
  const [filter, setFilter] = useState('All');
  const [showItemsLeft, setShowItemsLeft] = useState(false);

  useEffect(() => {
    localStorage.setItem(todoKey, JSON.stringify(listTodo));
  }, [listTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === '') {
      setIsInvalid(true);
      return;
    }

    const finalDate = taskDate
      ? new Date(taskDate).toLocaleString()
      : new Date().toLocaleString();

    setListTodo([
      ...listTodo,
      {
        id: Date.now(),
        text: input,
        isCompleted: false,
        date: finalDate,
      },
    ]);

    setInput('');
    setTaskDate('');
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

  const filterMap = new Map([
    ['Active', (list) => list.filter((item) => !item.isCompleted)],
    ['Completed', (list) => list.filter((item) => item.isCompleted)],
    ['All', (list) => list],
  ]);

  const getFilteredListTodo = () => {
    const filterFunction = filterMap.get(filter) || filterMap.get('All');
    return filterFunction(listTodo);
  };

  const getDeadlineStatus = (dateString) => {
    const deadline = new Date(dateString);
    const now = new Date();
    const diff = now - deadline;

    if (diff > 0) {
      const minutes = Math.floor(diff / (1000 * 60));
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      if (days > 0) return `Deadline Expired ${days} day${days > 1 ? 's' : ''} ago`;
      if (hours > 0) return `Deadline Expired ${hours} hour${hours > 1 ? 's' : ''} ago`;
      return `Deadline Expired ${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else {
      const ahead = -diff;
      const minutes = Math.floor(ahead / (1000 * 60));
      const hours = Math.floor(ahead / (1000 * 60 * 60));
      const days = Math.floor(ahead / (1000 * 60 * 60 * 24));

      if (days > 0) return `Due in ${days} day${days > 1 ? 's' : ''}`;
      if (hours > 0) return `Due in ${hours} hour${hours > 1 ? 's' : ''}`;
      return `Due in ${minutes} minute${minutes > 1 ? 's' : ''}`;
    }
  };

  const itemsLeft = listTodo.filter((item) => !item.isCompleted);

  return (
    <div className="app">
     
      <div className="input-container">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={input}
            className={isInvalid ? 'invalid-input' : ''}
            onChange={handleChange}
            placeholder="Your todo..."
            size={70}
          />
          <input
            type="datetime-local"
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>
        {isInvalid && <p className="error-message">Please enter a task!</p>}
      </div>

   
      <ul>
        {getFilteredListTodo().map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              id={`checkbox-${item.id}`}
              checked={item.isCompleted}
              onChange={() => toggleTodoCompletion(item.id)}
            />
            <label
              htmlFor={`checkbox-${item.id}`}
              style={{
                textDecoration: item.isCompleted ? 'line-through' : 'none',
              }}
            >
              {item.text}
            </label>
            <div className="date-time">
              <small className="date">{item.date}</small>
            </div>
            <div className="deadline-expired">
              <span className="deadline">{getDeadlineStatus(item.date)}</span>
            </div>
            <button onClick={() => deleteListTodo(item.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div className="footer">
        <div className="filters">
          <button
            onClick={() => setFilter('All')}
            className={filter === 'All' ? 'active' : ''}
          >
            All
          </button>
          <button
            onClick={() => setFilter('Active')}
            className={filter === 'Active' ? 'active' : ''}
          >
            Active
          </button>
          <button
            onClick={() => setFilter('Completed')}
            className={filter === 'Completed' ? 'active' : ''}
          >
            Completed
          </button>
          <button onClick={() => setShowItemsLeft(!showItemsLeft)}>
            Show Items Left ({itemsLeft.length})
          </button>
        </div>
      </div>

      {showItemsLeft && (
        <div className="items-left">
          <h3>Items Left:</h3>
          <ul>
            {itemsLeft.map((item) => (
              <li key={item.id}>
                <span>📝 {item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
