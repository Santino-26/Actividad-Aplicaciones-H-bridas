import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

function FavoritosPage({ favoritos = [], onToggleFavorito }) {
  const navigate = useNavigate();

  return (
    <div className="container py-5 min-vh-100">
      <div className="text-center mb-5">
        <h2 className="fw-bold" style={{ color: '#1e3932', fontSize: '2.5rem' }}>Mis Favoritos</h2>
        <p className="text-muted">Tus cafés seleccionados de Starbucks® para disfrutar en casa.</p>
      </div>

      {favoritos.length === 0 ? (
        <div className="text-center py-5 shadow-sm rounded-4 bg-light border border-light">
          <i className="bi bi-heart text-muted mb-3" style={{ fontSize: '3rem' }}></i>
          <h4 className="text-dark fw-bold">Tu lista está vacía</h4>
          <p className="text-muted small px-3">Explorá nuestra selección premium y agregá tus cafés preferidos.</p>
          <button
            onClick={() => navigate('/')}
            className="btn text-white fw-bold px-4 py-2 rounded-pill mt-2"
            style={{ backgroundColor: '#1e3932' }}
          >
            Descubrir cafés
          </button>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {favoritos.map((producto) => {
            const numeroImagen = producto.id <= 5 ? producto.id : (producto.id % 5) + 1;
            const rutaImagen = `/img/caffes/capuchinos/${numeroImagen}.png`;
            return (
              <div className="col" key={producto.id}>
                <Card nombre={producto.nombre} categoria={producto.categoria} imagen={rutaImagen}>
                  <p className="card-text text-muted small">{producto.descripcion}</p>
                  <button
                    onClick={() => onToggleFavorito(producto)}
                    className="btn btn-sm text-white fw-bold rounded-pill px-4 mt-2 w-100 d-flex align-items-center justify-content-center gap-2"
                    style={{ backgroundColor: '#1e3932', borderColor: '#1e3932' }}
                  >
                    <i className="bi bi-heart-fill"></i> Quitar de Favoritos
                  </button>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FavoritosPage;
