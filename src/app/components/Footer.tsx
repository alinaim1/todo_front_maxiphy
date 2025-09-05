import React from 'react';
import './todo.css';

const Footer: React.FC = () => (
  <footer className="w-full py-4 text-center bg-gray-100 text-gray-700 mt-auto shadow">
    &copy; {new Date().getFullYear()} Maxiphy ToDoList. All rights reserved.
  </footer>
);

export default Footer;
