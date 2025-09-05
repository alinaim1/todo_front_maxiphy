/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NavLink: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setToken(localStorage.getItem('token'));
    }
  }, [pathname]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleStorage = (e: StorageEvent) => {
        if (e.key === 'token') {
          setToken(e.newValue);
        }
      };
      window.addEventListener('storage', handleStorage);
      return () => window.removeEventListener('storage', handleStorage);
    }
  }, []);

  const handleLogout = () => {
  localStorage.removeItem('token');
  setToken(null);
  // Force reload to update navbar state after logout
  router.replace('/auth/register');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.3rem' }}>
        <span>Maxiphy</span>
        <span>ToDoList</span>
        <img src="/logo.svg" alt="Logo" style={{ height: '2rem', verticalAlign: 'middle' }} />

      </div>
      <div className="navbar-links">
        {token ? (
          <>
            <Link href="/">Dashboard</Link>

            <Link href="/auth/profile">Profile</Link>
            <button onClick={handleLogout} style={{
              color: 'var(--system-blue)',
              fontWeight: 500,
              margin: '0 1rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1rem',
              textDecoration: 'underline',
              transition: 'color 0.2s',
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link href="/auth/register">Register</Link>
            <Link href="/auth/login">Login</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavLink;