import React from 'react';
import './todo.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ children, onClick, type = 'button' }) => (
  <button className="todo-btn" type={type} onClick={onClick}>
    {children}
  </button>
);

export default Button;
