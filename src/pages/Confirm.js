import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Confirm(){
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking || {};

  return (
    <div className="card p-3 shadow-sm text-center">
      <h3>Réservation confirmée 🎉</h3>
      <p>Réf: <strong>{booking.ref || '—'}</strong></p>
      <p>Train: {booking.trainId || '—'} — Siège: {booking.seat || '—'}</p>
      <div className="mt-3">
        <button className="btn btn-outline-primary me-2" onClick={()=>navigate('/bookings')}>Voir mes réservations</button>
        <button className="btn btn-primary" onClick={()=>navigate('/')}>Retour à l'accueil</button>
      </div>
    </div>
  );
}

export default Confirm;
