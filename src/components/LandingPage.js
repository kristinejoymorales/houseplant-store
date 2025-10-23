import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => (
  <div className="landing">
    <h1>Green Haven 🌿</h1>
    <p>We bring nature to your home with curated houseplants for every lifestyle.</p>
    <Link to="/products">
      <button>Get Started</button>
    </Link>
  </div>
);

export default LandingPage;
