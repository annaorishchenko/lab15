import React from 'react';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>© {currentYear} - Дата создания сайта: Апрель 2026</p>
        <p>Автор: Орищенко Анна Сергеевна</p>
      </div>
    </footer>
  );
}

export default Footer;