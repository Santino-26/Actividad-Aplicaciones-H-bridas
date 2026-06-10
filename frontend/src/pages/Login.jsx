import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validar = () => {
    if (!email.trim()) return 'El email es obligatorio.';
    if (!/\S+@\S+\.\S+/.test(email)) return 'El email no tiene un formato válido.';
    if (!password.trim()) return 'La contraseña es obligatoria.';
    if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const mensajeError = validar();
    if (mensajeError) { setError(mensajeError); return; }

    setLoading(true);
    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Ocurrió un error al iniciar sesión');

      localStorage.setItem('token', data.token);
      localStorage.setItem('userEmail', email);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4 shadow-sm border-0 rounded-4" style={{ width: '100%', maxWidth: '450px', backgroundColor: '#ffffff' }}>
      <h2 className="fw-bold text-center mb-2" style={{ color: '#1e3932' }}>Iniciar Sesión</h2>
      <p className="text-muted text-center small mb-4">Qué bueno verte de nuevo. Ingresá tus datos.</p>

      {error && <div className="alert alert-danger p-2 small text-center rounded-3">{error}</div>}

      <form onSubmit={handleSubmit} className="text-start" noValidate>
        <div className="mb-3">
          <label className="form-label fw-bold text-dark small">Correo Electrónico:</label>
          <input type="email" className="form-control rounded-3" placeholder="pepelucho@gmail.com"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mb-4">
          <label className="form-label fw-bold text-dark small">Contraseña:</label>
          <input type="password" className="form-control rounded-3" placeholder="••••••"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn text-white fw-bold w-100 rounded-pill py-2 mb-3"
          style={{ backgroundColor: '#1e3932' }} disabled={loading}>
          {loading ? <><span className="spinner-border spinner-border-sm me-2" role="status"></span>Ingresando...</> : 'Ingresar'}
        </button>
        <div className="text-center mt-2">
          <p className="text-muted small mb-0">
            ¿No tenés una cuenta?{' '}
            <Link to="/register" className="fw-bold text-decoration-none" style={{ color: '#1e3932' }}>
              Registrate acá
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
