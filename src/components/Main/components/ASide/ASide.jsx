import React from 'react';
import './ASide.css';

function Aside() {
  const lastName = "Орищенко";
  const firstName = "Анна";
  const patronymic = "Сергеевна";

  return (
    <aside className="aside">
      <div className="aside-content">
        <div className="profile-card">
          <div className="profile-icon">👤</div>
          <h3>Информация о студенте</h3>
          <div className="student-info">
            <p><strong>Фамилия:</strong> {lastName}</p>
            <p><strong>Имя:</strong> {firstName}</p>
            <p><strong>Отчество:</strong> {patronymic}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Aside;