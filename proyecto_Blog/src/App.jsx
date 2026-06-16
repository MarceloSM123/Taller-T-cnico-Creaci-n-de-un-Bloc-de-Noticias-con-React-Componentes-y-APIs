import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <ListaNoticias />
      </main>
      <footer className="footer">
        <p>Bloc de Noticias - Consumiendo JSONPlaceholder API</p>
      </footer>
    </div>
  );
}

export default App;