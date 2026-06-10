import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header({ cantidadFavoritos }) {
  const isAuth = localStorage.getItem('token');
  const userEmail = localStorage.getItem('userEmail');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <header id="starbucks-script" className="header-custom sticky-top shadow-sm d-flex align-items-center justify-content-between px-4 py-2 bg-white">

      {/* NAVEGACIÓN IZQUIERDA */}
      <nav className="barranav nav-izquierda d-none d-lg-flex" style={{ flex: '1', maxWidth: '45%' }}>
        <ul id="menu-desktop" className="d-flex align-items-center mb-0 list-unstyled gap-3 w-100">
          <li><Link to="/#cafes" className="nav-link-custom text-decoration-none"><span className="fw-semibold text-dark small">Menú</span></Link></li>
          <li><Link to="/#historia" className="nav-link-custom text-decoration-none"><span className="fw-semibold text-dark small">Conocé más</span></Link></li>
          <li><Link to="/favoritos" className="nav-link-custom text-decoration-none"><span className="fw-semibold text-dark small">Favoritos</span></Link></li>
          <span className="text-muted opacity-50">|</span>
          {!isAuth ? (
            <>
              <li><Link to="/login" className="nav-link-custom text-decoration-none"><span className="fw-bold small" style={{ color: '#1e3932' }}>Ingresar</span></Link></li>
              <li><Link to="/register" className="nav-link-custom text-decoration-none"><span className="fw-bold small" style={{ color: '#1e3932' }}>Registrarse</span></Link></li>
            </>
          ) : (
            <li className="d-flex align-items-center gap-2" style={{ maxWidth: '180px' }}>
              <span className="text-muted small fw-semibold" style={{ fontSize: '12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'inline-block', maxWidth: '120px' }} title={userEmail}>
                {userEmail}
              </span>
              <button onClick={handleLogout} className="border-0 bg-transparent p-0 text-danger fw-bold small" style={{ cursor: 'pointer', fontSize: '12px' }}>
                Salir
              </button>
            </li>
          )}
        </ul>
      </nav>

      {/* LOGO CENTRAL */}
      <div id="logo-starbucks" className="position-absolute start-50 translate-middle-x" style={{ zIndex: '10' }}>
        <Link to="/" aria-label="Logo Starbucks" className="d-block"></Link>
      </div>

      {/* BOTÓN MENÚ MOBILE */}
      <button className="d-lg-none border-0 bg-transparent" type="button"
        data-bs-toggle="offcanvas" data-bs-target="#menuOffcanvas"
        aria-controls="menuOffcanvas" aria-label="Abrir menú">
        <i className="bi bi-list fs-1" id="icono-menu"></i>
      </button>

      {/* BLOQUE DERECHO */}
      <div className="botones-nav d-none d-lg-flex align-items-center justify-content-end gap-3 flex-nowrap" style={{ flex: '1', maxWidth: '45%' }}>
        <div className="d-flex align-items-center gap-2 flex-nowrap">
          {cantidadFavoritos > 0 && (
            <span id="total-favoritos" className="fw-bold text-dark small" style={{ whiteSpace: 'nowrap' }}>
              {cantidadFavoritos} {cantidadFavoritos === 1 ? 'favorito' : 'favoritos'}
            </span>
          )}
          <Link to="/favoritos" id="favoritos-btn" style={{ position: 'relative' }} className="text-dark fs-5 text-decoration-none d-inline-flex">
            <i className="bi bi-heart"></i>
            {cantidadFavoritos > 0 && (
              <span id="contador-favoritos" className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '10px' }}>
                {cantidadFavoritos}
              </span>
            )}
          </Link>
        </div>
        <a href="#footer-info" className="text-dark fs-5"><i className="bi bi-info-circle"></i></a>
      </div>

      {/* MOBILE OFFCANVAS */}
      <div className="offcanvas offcanvas-top" tabIndex="-1" id="menuOffcanvas" aria-labelledby="menuOffcanvasLabel">
        <div className="offcanvas-header d-flex justify-content-between align-items-center px-3">
          <div id="logo-starbucks-offcanvas">
            <Link to="/" data-bs-dismiss="offcanvas" aria-label="Logo Starbucks"></Link>
          </div>
          <button type="button" className="border-0 bg-transparent" data-bs-dismiss="offcanvas" aria-label="Cerrar menú">
            <i className="bi bi-x-lg fs-2" id="icono-cerrar"></i>
          </button>
        </div>
        <div className="offcanvas-body d-flex flex-column gap-4 px-4">
          <Link to="/" className="nav-link menu-item" data-bs-dismiss="offcanvas">Inicio</Link>
          <Link to="/#cafes" className="nav-link menu-item" data-bs-dismiss="offcanvas">Explorá nuestro menú</Link>
          <Link to="/#historia" className="nav-link menu-item" data-bs-dismiss="offcanvas">Conocé más</Link>
          <Link to="/favoritos" className="nav-link menu-item d-flex align-items-center justify-content-between" data-bs-dismiss="offcanvas">
            <span>Favoritos</span>
            {cantidadFavoritos > 0 && <span className="badge rounded-pill bg-danger">{cantidadFavoritos}</span>}
          </Link>
          <a href="#footer-info" className="nav-link menu-item" data-bs-dismiss="offcanvas">Sobre el alumno</a>
          <hr className="my-1 text-muted" />
          {!isAuth ? (
            <>
              <Link to="/login" className="nav-link menu-item" data-bs-dismiss="offcanvas">Iniciar Sesión</Link>
              <Link to="/register" className="nav-link menu-item" data-bs-dismiss="offcanvas">Registro</Link>
            </>
          ) : (
            <>
              <span className="text-muted small px-3">{userEmail}</span>
              <button onClick={handleLogout} className="nav-link menu-item text-danger border-0 bg-transparent text-start" data-bs-dismiss="offcanvas">Cerrar Sesión</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
