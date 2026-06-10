import React from 'react';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const PRODUCTOS_STARBUCKS = [
  { id: 1, nombre: "Lattes", categoria: "Cafés Calientes", descripcion: "El café latte caliente de Starbucks es una bebida clásica elaborada con su espresso intenso y característico, combinado con leche vaporizada suave y sedosa..." },
  { id: 2, nombre: "Cappuccinos", categoria: "Cafés Calientes", descripcion: "El Cappuccino de Starbucks es una bebida caliente clásica que combina espresso intenso con leche vaporizada y una capa gruesa de espuma..." },
  { id: 3, nombre: "Flat White", categoria: "Cafés Calientes", descripcion: "El Flat White de Starbucks es una bebida caliente de café intenso, elaborada con shots de ristretto y leche entera vaporizada..." },
  { id: 4, nombre: "Americanos", categoria: "Cafés Calientes", descripcion: "El Caffè Americano de Starbucks es una bebida caliente clásica que combina shots de espresso intenso con agua caliente..." },
  { id: 5, nombre: "Macchiatos", categoria: "Cafés Calientes", descripcion: "Particularmente el famoso Caramel Macchiato, es una bebida elaborada con leche al vapor, jarabe de vainilla, espresso y salsa de caramelo..." },
  { id: 8, nombre: "Shaken Espresso", categoria: "Cafés Fríos", descripcion: "Espresso agitado con hielo y un toque de endulzante, logrando una emulsión fría y espumosa..." },
  { id: 9, nombre: "Capuccino Frío", categoria: "Cafés Fríos", descripcion: "Proporciones iguales de espresso, leche líquida y una espuma de leche muy espesa y aireada..." },
  { id: 16, nombre: "Cold Brew", categoria: "Cafés Fríos", descripcion: "Infusionada en frío durante 20 horas con granos 100% arábica de Nariño, Colombia, y África Oriental..." },
  { id: 18, nombre: "Caramel Frappuccino", categoria: "Frappuccinos", descripcion: "Bebida fría con caramelo y café. Perfil de sabor: Dulce y cremoso. Ideal para quienes disfrutan sabores dulces." }
];

function Home({ favoritos = [], onToggleFavorito }) {
  const [slideActivo, setSlideActivo] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSlideActivo((prevSlide) => (prevSlide === 0 ? 1 : 0));
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <main>
      {/* 1. BANNER PRINCIPAL */}
      <section className="banner-starbucks position-relative text-center text-white">
        <img src="img/banner/starbucks_banner.jpg" className="img-fluid w-100" alt="Banner Starbucks" />
        <div className="banner-contenido position-absolute top-50 start-50 translate-middle">
          <p className="subtitulo mb-2">ENCONTRÁ EL CAFÉ PARA VOS</p>
          <h1 className="titulo-banner">Starbucks<sup>®</sup> at Home Argentina</h1>
          <p className="descripcion-banner">Disfrutá del café Starbucks<sup>®</sup> que te gusta, en nuestros lugares o en tu casa</p>
          <a href="#cafes" className="btn btn-banner">Descubrí nuestros cafés</a>
        </div>
      </section>

      <section className="seccion-cafe text-center py-5">
        <div className="container">
          <h2 className="titulo-cafe">Starbucks® Coffee. En tu casa, a tu manera</h2>
          <p className="descripcion-cafe mt-3">
            Un sabor tan unique como en casa, descubrí nuestro café Starbucks<sup>®</sup> y hacelo el tuyo en casa. 
            Disfrutá de una fresca taza de café 100% arábica o de un café inspirado en nuestros clásicos, cuándo y cómo quieras.
          </p>
        </div>
      </section>

      <div id="carrusel-starbucks" className="carousel slide">
        <div className="carousel-inner">
          <div className={`carousel-item ${slideActivo === 0 ? "active" : ""}`}>
            <img src="img/banner/banner1.jpg" className="d-block w-100" alt="Banner 1" />
            <div className="overlay"></div>
            <div className="carousel-caption d-block text-start">
              <p className="subtitulo-carrusel">Comprometidos tanto en el interior como en el exterior de la misma</p>
              <h2 className="titulo-carrusel">Cápsulas fabricadas con <br />80% de aluminio reciclado</h2>
              <p className="descripcion-carrusel">
                Ayudá a reciclar con cada taza de café Starbucks<sup>®</sup> by Nespresso<sup>®</sup> y dale una segunda vida al aluminio.
              </p>
              <a href="#" className="btn btn-success boton-carrusel">Más información</a>
            </div>
          </div>

          <div className={`carousel-item ${slideActivo === 1 ? "active" : ""}`}>
            <img src="img/banner/banner2.jpg" className="d-block w-100" alt="Banner 2" />
            <div className="overlay"></div>
            <div className="carousel-caption d-block text-start">
              <p className="subtitulo-carrusel">Nuevo Café, Nueva Energía</p>
              <h2 className="titulo-carrusel">Descubrí la intensidad del espresso</h2>
              <p className="descripcion-carrusel">
                Sentí el sabor inconfundible del café Starbucks<sup>®</sup> en cápsulas compatibles.
              </p>
              <a href="#" className="btn btn-success boton-carrusel">Descubrí más</a>
            </div>
          </div>
        </div>
      </div>
      <section id="historia" className="historia-starbucks container d-flex flex-wrap align-items-center justify-content-center py-5">
        <div className="col-md-6 text-center text-md-start">
          <img src="img/historia/historia-starbucks.jpg" alt="Historia de Starbucks" className="img-fluid rounded" />
        </div>
        <div className="col-md-6 mt-4 mt-md-0 px-md-5 text-start">
          <p className="historia-subtitulo">SOBRE STARBUCKS<sup>®</sup></p>
          <h2 className="historia-titulo">La historia de<br />Starbucks<sup>®</sup></h2>
          <p className="historia-descripcion">
            Descubrí lo que hace que Starbucks<sup>®</sup> sea único, desde nuestro compromiso con la conexión humana y el café de calidad, hasta nuestras acogedoras cafeterías y deliciosos cafés que podés disfrutar en casa.
          </p>
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <a href="#" className="btn btn-success boton-historia">Leer Artículo</a>
            <div className="tiempo-lectura">
              <i className="bi bi-clock"></i> 5 min
            </div>
          </div>
        </div>
      </section>

      <section className="historia-cafe container-fluid py-5">
        <div className="container d-flex flex-wrap align-items-center justify-content-center">
          <div className="col-md-6 mt-4 mt-md-0 px-md-5 text-start text-light">
            <p className="historia-subtitulo">SUSTENTABILIDAD</p>
            <h2 className="historia-titulo">C.A.F.E. Practices</h2>
            <p className="historia-descripcion">
              La piedra angular del enfoque de abastecimiento ético de Starbucks para comprar café son el programa de Prácticas C.A.F.E (Café y Equidad de los Agricultores)
            </p>
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <a href="#" className="btn btn-dark boton-historia">Leer Artículo</a>
              <div className="tiempo-lectura-2 text-light">
                <i className="bi bi-clock"></i> 3 min
              </div>
            </div>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <img src="img/sustentabilidad/sustentabilidad-starbucks.jpg" alt="C.A.F.E. Practices" className="img-fluid rounded" />
          </div>
        </div>
      </section>

      <section id="cafes" className="productos-container">
        <div className="container-starbucks py-4 text-center">
          <p className="subtitulo-categorias mb-2">Nuestra selección premium</p>
          <h2 className="titulo-seccion">Menú Starbucks<sup>®</sup></h2>
        </div>
        <div className="container px-4">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4" id="productos-grid">
            {PRODUCTOS_STARBUCKS.map((producto) => {
              const numeroImagen = producto.id <= 5 ? producto.id : (producto.id % 5) + 1;
              const rutaImagen = `/img/caffes/capuchinos/${numeroImagen}.png`;
              
              const esFavorito = favoritos.some(fav => fav.id === producto.id);

              return (
                <div className="col" key={producto.id}>
                  <Card 
                    nombre={producto.nombre} 
                    categoria={producto.categoria}
                    imagen={rutaImagen}
                  >
                    <p className="card-text text-muted small">{producto.descripcion}</p>
                    <Link
                      to={`/producto/${producto.id}`}
                      className="btn btn-outline-secondary btn-sm rounded-pill px-4 mt-2 w-100 d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="bi bi-eye"></i> Ver detalle
                    </Link>
                    <button 
                      onClick={() => onToggleFavorito(producto)}
                      className="btn btn-sm rounded-pill px-4 mt-2 w-100 d-flex align-items-center justify-content-center gap-2"
                      style={{ 
                        transition: 'all 0.2s ease-in-out',
                        backgroundColor: esFavorito ? '#1e3932' : 'transparent',
                        color: esFavorito ? '#ffffff' : '#1e3932',
                        borderColor: '#1e3932'
                      }}
                    >
                      <i className={`bi ${esFavorito ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                      {esFavorito ? 'Favorito' : 'Añadir Favorito'}
                    </button>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;