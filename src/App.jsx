import React from 'react';
import TodoInput from './components/TodoInput'; // Adjust path if needed
import TodoList from './components/TodoList';   // Adjust path if needed
import './App.css'; // Import your CSS file

function App() {
  return (
    <div className="todo-app-container"> {/* Added a main container */}
      <h1>My Todo List</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default App;
