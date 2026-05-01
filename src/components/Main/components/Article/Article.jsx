import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './Article.css';

function NewsPage() {
  return (
    <div className="article-content">
      <h1>Последние новости</h1>
      <p className="article-text">
        Сегодня отличный день для изучения React!
      </p>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="article-content">
      <h1>Южный федеральный университет</h1>
    </div>
  );
}

function ContactsPage() {
  return (
    <div className="article-content">
      <h1>Контактная информация</h1>
      <div className="contacts-info">
        <p className="contact-item">
          <span className="contact-label">Телефон:</span>
          <span className="contact-value">+7 (988) 679-53-60</span>
        </p>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="article-content not-found">
      <h1>404 - Страница не найдена</h1>
    </div>
  );
}

function Article() {
  return (
    <article className="article">
      <Routes>
        <Route path="/news" element={<NewsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/" element={<NewsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </article>
  );
}

export default Article;