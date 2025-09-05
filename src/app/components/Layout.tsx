import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import './todo.css';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="layout">
    <Navbar />
    <main className="main-content">{children}</main>
    <Footer />
  </div>
);

export default Layout;
