import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import store from '../store';

function Results(){
  const location = useLocation();
  const navigate = useNavigate();
  const {state} = location;
  function viewDetail(id){
    navigate('/detail/' + id, {state});
  }

  return (
    <div>
      <h3>Résultats</h3>
      <div className="list-group">
        {store.trains.map(t=>(
          <div key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{t.code}</strong> <div className="text-muted">{t.from} → {t.to}</div>
              <div className="text-muted small">{t.depart} — {t.arrive} • {t.duration}</div>
            </div>
            <div className="text-end">
              <div className="mb-1"><strong>USD {t.price.toFixed(2)}</strong></div>
              <button className="btn btn-sm btn-primary" onClick={()=>viewDetail(t.id)}>Choisir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Results;
