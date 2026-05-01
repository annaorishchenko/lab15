import React from 'react';
import { Link } from 'react-router-dom';
import './Head.css';

function Head() {
  return (
    <header className="head">
      <nav className="head-nav">
        <Link to="/news" className="nav-link">Новости</Link>
        <Link to="/about" className="nav-link">О проекте</Link>
        <Link to="/contacts" className="nav-link">Контакты</Link>
      </nav>
    </header>
  );
}

export default Head;