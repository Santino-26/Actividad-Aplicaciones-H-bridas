import React from 'react';

function Card({ nombre, categoria, imagen, children }) {
  const imgFallback = "img/banner/starbucks_banner.jpg";

  return (
    <div className="card h-100 shadow-sm border-0 JSONcard-custom text-center">
      <div className="card-header bg-transparent border-0 pt-3">
        <span className="badge rounded-pill bg-success text-white px-3 py-2">
          {categoria}
        </span>
      </div>
      <img 
        src={imagen || imgFallback} 
        className="card-img-top img-fluid px-4 py-2 mx-auto" 
        alt={nombre} 
        style={{ maxHeight: "200px", objectFit: "contain" }}
      />
      <div className="card-body d-flex flex-column justify-content-between">
        <h5 className="card-title fw-bold text-dark mb-3">{nombre}</h5>
        <div className="card-content-dynamic mb-3">
          {children}
        </div>

      </div>
    </div>
  );
}

export default Card;