import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';

function Home(){
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  function onSearch(e){
    e.preventDefault();
    navigate('/results', {state:{from,to,date}});
  }

  return (
    <div className="row">
      <div className="col-md-7">
        <h2>Réservez votre prochain voyage en train</h2>
        <p className="text-muted">Simple, rapide et sécurisé</p>
        <form onSubmit={onSearch} className="card p-3 shadow-sm">
          <div className="row g-2">
            <div className="col-md-6">
              <label className="form-label">De</label>
              <input className="form-control" value={from} onChange={e=>setFrom(e.target.value)} placeholder="Gare de départ" />
            </div>
            <div className="col-md-6">
              <label className="form-label">À</label>
              <input className="form-control" value={to} onChange={e=>setTo(e.target.value)} placeholder="Gare d'arrivée" />
            </div>
            <div className="col-md-4">
              <label className="form-label">Date</label>
              <input type="date" className="form-control" value={date} onChange={e=>setDate(e.target.value)} />
            </div>
            <div className="col-md-8 d-flex align-items-end justify-content-end">
              <button className="btn btn-primary">Rechercher</button>
            </div>
          </div>
        </form>
      </div>

      <div className="col-md-5">
        <div className="card p-3 shadow-sm mb-3">
          <h5>Avantages</h5>
          <ul>
            <li>Billet électronique avec QR</li>
            <li>Choix du siège</li>
            <li>Modes de paiement locaux</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;
