import { useState, useEffect } from 'react';
import TarjetaNoticia from './TarjetaNoticia';
import './ListaNoticias.css';

function ListaNoticias() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al cargar las noticias');
        }
        return response.json();
      })
      .then(data => {
        setNoticias(data.slice(0, 12)); // Limitamos a 12 noticias
        setCargando(false);
      })
      .catch(error => {
        console.error('Error fetching:', error);
        setError(error.message);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando noticias...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>⚠️ {error}</p>
        <button onClick={() => window.location.reload()}>Reintentar</button>
      </div>
    );
  }

  return (
    <div className="noticias-container">
      <div className="noticias-header">
        <h2>📝 Últimas Noticias</h2>
        <p>Mostrando {noticias.length} de 100 publicaciones</p>
      </div>
      <div className="grid-noticias">
        {noticias.map(noticia => (
          <TarjetaNoticia key={noticia.id} noticia={noticia} />
        ))}
      </div>
    </div>
  );
}

export default ListaNoticias;