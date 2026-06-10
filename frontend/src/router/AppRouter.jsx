import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Detail from '../pages/Detail';
import FavoritosPage from '../pages/FavoritosPage';

function AppRouter() {
  const [favoritos, setFavoritos] = useState([]);

  const toggleFavorito = (producto) => {
    const isAuthenticated = localStorage.getItem('token');
    if (!isAuthenticated) {
      alert('¡Hola! Para guardar tus cafés favoritos, primero tenés que iniciar sesión o registrarte.');
      window.location.href = '/login';
      return;
    }
    if (favoritos.some(fav => fav.id === producto.id)) {
      setFavoritos(favoritos.filter(fav => fav.id !== producto.id));
    } else {
      setFavoritos([...favoritos, producto]);
    }
  };

  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100 bg-white">
        <Header cantidadFavoritos={favoritos.length} />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home favoritos={favoritos} onToggleFavorito={toggleFavorito} />} />
            <Route path="/login" element={<div className="container d-flex justify-content-center py-5"><Login /></div>} />
            <Route path="/register" element={<div className="container d-flex justify-content-center py-5"><Register /></div>} />
            <Route path="/favoritos" element={<FavoritosPage favoritos={favoritos} onToggleFavorito={toggleFavorito} />} />
            <Route path="/producto/:id" element={<Detail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default AppRouter;
