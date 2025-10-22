import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <div className='bg-red-500'>
      <nav>
        <Link to="/">Accueil</Link> |{' '}
        <Link to="/about">À propos</Link> |{' '}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        {/* Définition des routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        {/* Route pour les pages non trouvées (404) */}
        <Route path="*" element={<div>Page non trouvée</div>} />
      </Routes>
    </div>
  );
}

export default App;
