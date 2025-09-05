import React from 'react';
import './todo.css';

const Navbar: React.FC = () => (
  <nav className="navbar">
    <div className="navbar-logo">Maxiphy ToDoList</div>
    <div className="navbar-links">
      <a href="/auth/register">Register</a>
      <a href="/dashboard">Dashboard</a>
    </div>
  </nav>
);

export default Navbar;
