import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

function Payment(){
  const navigate = useNavigate();
  const draft = JSON.parse(sessionStorage.getItem('draftBooking') || '{}');
  const [name, setName] = useState('');
  const [card, setCard] = useState('');

  function pay(){
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const ref = 'RF-2025-' + Math.floor(Math.random()*900+100);
    const booking = {...draft, ref, name};
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    navigate('/confirm', {state:{booking}});
  }

  return (
    <div className="card p-3 shadow-sm">
      <h4>Paiement</h4>
      <p className="text-muted">Prototype de paiement — informations fictives</p>
      <div className="row g-2">
        <div className="col-md-6">
          <label className="form-label">Nom sur la carte</label>
          <input className="form-control" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="col-md-6">
          <label className="form-label">Numéro de carte</label>
          <input className="form-control" value={card} onChange={e=>setCard(e.target.value)} />
        </div>
      </div>
      <div className="mt-3">
        <button className="btn btn-primary" onClick={pay}>Payer USD {draft.price}</button>
      </div>
    </div>
  );
}

export default Payment;
