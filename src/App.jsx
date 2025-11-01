import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Weather from './pages/Weather';

function App() {
  return (
    <div className="bg-dark text-light min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-black px-3">
        <Link className="navbar-brand fw-bold" to="/">Musfiqur Rahman</Link>
        <div className="ms-auto">
          <Link className="nav-link d-inline text-light me-3" to="/">Home</Link>
          <Link className="nav-link d-inline text-light" to="/weather">Weather</Link>
        </div>
      </nav>

      <div className="container py-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
