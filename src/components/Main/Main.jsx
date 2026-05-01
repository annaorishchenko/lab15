import React from 'react';
import './Main.css';
import Section from './components/Section/Section';
import Article from './components/Article/Article';
import ASide from './components/ASide/ASide';

function Main() {
  return (
    <main className="main">
      <Section />
      <Article />
      <ASide />
    </main>
  );
}

export default Main;