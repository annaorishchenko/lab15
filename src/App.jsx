import React from 'react';
import './App.css';
import Head from './components/Head/Head';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="app">
      <Head />
      <Main />
      <Footer />
    </div>
  );
}

export default App;