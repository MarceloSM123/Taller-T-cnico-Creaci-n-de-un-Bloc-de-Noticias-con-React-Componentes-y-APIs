
import './TarjetaNoticia.css';

function TarjetaNoticia({ noticia }) {
  const bodyResumido = noticia.body.length > 120 
    ? noticia.body.substring(0, 120) + '...' 
    : noticia.body;

  return (
    <div className="card">
      <div className="card-badge">Noticia #{noticia.id}</div>
      <h3 className="card-title">{noticia.title}</h3>
      <p className="card-body">{bodyResumido}</p>
      <button className="card-btn">Leer más →</button>
    </div>
  );
}

export default TarjetaNoticia;