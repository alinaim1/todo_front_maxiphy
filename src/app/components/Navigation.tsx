
import React from 'react';
import Link from 'next/link';
import './todo.css';

const Navigation = () => (
	<nav className="navbar">
		<div className="navbar-logo">Maxiphy ToDoList</div>
		<div className="navbar-links">
			<Link href="/auth/register">Register</Link>
			<Link href="/dashboard">Dashboard</Link>
            <Link href="/auth/login">Login</Link>
		</div>
	</nav>
);

export default Navigation;
