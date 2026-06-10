import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const PRODUCTOS_STARBUCKS = [
  { id: 1, nombre: "Lattes", categoria: "Cafés Calientes", descripcion: "El café latte caliente de Starbucks es una bebida clásica elaborada con su espresso intenso y característico, combinado con leche vaporizada suave y sedosa. Una capa delgada de espuma corona esta bebida, creando una experiencia suave y reconfortante.", precio: "$1.200", calorias: "190 kcal", tamano: "Grande (16 fl oz)" },
  { id: 2, nombre: "Cappuccinos", categoria: "Cafés Calientes", descripcion: "El Cappuccino de Starbucks es una bebida caliente clásica que combina espresso intenso con leche vaporizada y una capa gruesa de espuma. Perfecto para los amantes del café con carácter.", precio: "$1.100", calorias: "140 kcal", tamano: "Grande (16 fl oz)" },
  { id: 3, nombre: "Flat White", categoria: "Cafés Calientes", descripcion: "El Flat White de Starbucks es una bebida caliente de café intenso, elaborada con shots de ristretto y leche entera vaporizada. Una opción más concentrada para los verdaderos fanáticos del espresso.", precio: "$1.300", calorias: "170 kcal", tamano: "Tall (12 fl oz)" },
  { id: 4, nombre: "Americanos", categoria: "Cafés Calientes", descripcion: "El Caffè Americano de Starbucks es una bebida caliente clásica que combina shots de espresso intenso con agua caliente. Simple, directo y lleno de sabor.", precio: "$950", calorias: "15 kcal", tamano: "Grande (16 fl oz)" },
  { id: 5, nombre: "Macchiatos", categoria: "Cafés Calientes", descripcion: "Particularmente el famoso Caramel Macchiato, es una bebida elaborada con leche al vapor, jarabe de vainilla, espresso y salsa de caramelo. Dulce, aromático e inconfundible.", precio: "$1.450", calorias: "250 kcal", tamano: "Grande (16 fl oz)" },
  { id: 8, nombre: "Shaken Espresso", categoria: "Cafés Fríos", descripcion: "Espresso agitado con hielo y un toque de endulzante, logrando una emulsión fría y espumosa. Refrescante y con el punch del espresso.", precio: "$1.350", calorias: "120 kcal", tamano: "Grande (16 fl oz)" },
  { id: 9, nombre: "Capuccino Frío", categoria: "Cafés Fríos", descripcion: "Proporciones iguales de espresso, leche líquida y una espuma de leche muy espesa y aireada. La versión fría del clásico italiano.", precio: "$1.200", calorias: "130 kcal", tamano: "Grande (16 fl oz)" },
  { id: 16, nombre: "Cold Brew", categoria: "Cafés Fríos", descripcion: "Infusionada en frío durante 20 horas con granos 100% arábica de Nariño, Colombia, y África Oriental. El resultado: un café suave, sin acidez y con un sabor profundo.", precio: "$1.500", calorias: "5 kcal", tamano: "Venti (24 fl oz)" },
  { id: 18, nombre: "Caramel Frappuccino", categoria: "Frappuccinos", descripcion: "Bebida fría con caramelo y café. Perfil de sabor: Dulce y cremoso. Ideal para quienes disfrutan sabores dulces con café.", precio: "$1.650", calorias: "370 kcal", tamano: "Grande (16 fl oz)" },
];

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulamos una llamada a la API con los datos locales
    // En producción: fetch(`http://localhost:8080/api/productos/${id}`)
    const found = PRODUCTOS_STARBUCKS.find(p => p.id === parseInt(id));
    setTimeout(() => {
      setProducto(found || null);
      setLoading(false);
    }, 300);
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" style={{ color: '#1e3932' }} role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando producto...</p>
      </div>
    );
  }

  if (!producto) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold" style={{ color: '#1e3932' }}>Producto no encontrado</h2>
        <p className="text-muted">El café con ID #{id} no existe en nuestro menú.</p>
        <button
          className="btn text-white fw-bold rounded-pill px-4 mt-3"
          style={{ backgroundColor: '#1e3932' }}
          onClick={() => navigate('/')}
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  const numeroImagen = producto.id <= 5 ? producto.id : (producto.id % 5) + 1;
  const rutaImagen = `/img/caffes/capuchinos/${numeroImagen}.png`;

  return (
    <div className="container py-5">
      <button
        className="btn btn-outline-secondary rounded-pill mb-4 d-flex align-items-center gap-2"
        onClick={() => navigate(-1)}
      >
        <i className="bi bi-arrow-left"></i> Volver
      </button>

      <div className="row align-items-center g-5">
        <div className="col-md-5 text-center">
          <img
            src={rutaImagen}
            alt={producto.nombre}
            className="img-fluid rounded-4 shadow"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
            onError={(e) => { e.target.src = '/img/caffes/capuchinos/1.png'; }}
          />
        </div>

        <div className="col-md-7">
          <span className="badge rounded-pill px-3 py-2 mb-3 small fw-semibold"
            style={{ backgroundColor: '#d4edda', color: '#1e3932' }}>
            {producto.categoria}
          </span>

          <h1 className="fw-bold mb-3" style={{ color: '#1e3932' }}>{producto.nombre}</h1>
          <p className="text-muted lead">{producto.descripcion}</p>

          <hr className="my-4" />

          <div className="row g-3 mb-4">
            <div className="col-4 text-center">
              <div className="p-3 rounded-3" style={{ backgroundColor: '#f5f5f0' }}>
                <p className="small text-muted mb-1">Precio</p>
                <p className="fw-bold mb-0" style={{ color: '#1e3932' }}>{producto.precio}</p>
              </div>
            </div>
            <div className="col-4 text-center">
              <div className="p-3 rounded-3" style={{ backgroundColor: '#f5f5f0' }}>
                <p className="small text-muted mb-1">Calorías</p>
                <p className="fw-bold mb-0" style={{ color: '#1e3932' }}>{producto.calorias}</p>
              </div>
            </div>
            <div className="col-4 text-center">
              <div className="p-3 rounded-3" style={{ backgroundColor: '#f5f5f0' }}>
                <p className="small text-muted mb-1">Tamaño</p>
                <p className="fw-bold mb-0 small" style={{ color: '#1e3932' }}>{producto.tamano}</p>
              </div>
            </div>
          </div>

          <button
            className="btn text-white fw-bold rounded-pill px-5 py-2"
            style={{ backgroundColor: '#1e3932' }}
            onClick={() => navigate('/')}
          >
            Ver más productos
          </button>
        </div>
      </div>
    </div>
  );
}

export default Detail;
