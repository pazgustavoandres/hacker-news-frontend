import React from 'react';
import './App.css';
import ArticlesTable from './components/ArticlesTable';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Artículos de Hacker News - Node.js</h1>
      </header>
      <main className="App-main">
        <ArticlesTable />
      </main>
    </div>
  );
}

export default App;

