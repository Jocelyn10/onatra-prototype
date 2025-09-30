import React, {useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import store from '../store';

function Detail(){
  const {id} = useParams();
  const train = store.trains.find(t=>String(t.id)===id);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  if(!train) return <div>Train non trouvé</div>;

  const seats = Array.from({length: train.seats}, (_,i)=>i+1);

  function toPayment(){
    if(!selected){ alert('Sélectionne un siège'); return; }
    const draft = {trainId:train.id, seat:selected, price:train.price};
    sessionStorage.setItem('draftBooking', JSON.stringify(draft));
    navigate('/payment');
  }

  return (
    <div className="row">
      <div className="col-md-8">
        <div className="card p-3 shadow-sm">
          <h4>{train.code} — {train.from} → {train.to}</h4>
          <p className="text-muted">{train.depart} — {train.arrive} • {train.duration}</p>
          <hr />
          <h6>Choisis ton siège</h6>
          <div className="d-flex flex-wrap gap-2">
            {seats.map(s=>{
              const taken = [3,7,8,15].includes(s);
              return (
                <button key={s} className={'btn btn-sm ' + (taken ? 'btn-secondary disabled' : (selected===s ? 'btn-info' : 'btn-outline-primary'))}
                  onClick={()=>!taken && setSelected(s)}>
                  {s}
                </button>
              );
            })}
          </div>
          <div className="mt-3">
            <button className="btn btn-primary" onClick={toPayment}>Réserver & Payer</button>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card p-3 shadow-sm">
          <h6>Récapitulatif</h6>
          <p>{train.from} → {train.to}</p>
          <p>Siège: {selected || '—'}</p>
          <h5 className="mt-3">Prix: USD {train.price.toFixed(2)}</h5>
        </div>
      </div>
    </div>
  );
}

export default Detail;
