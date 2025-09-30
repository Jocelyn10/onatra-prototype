import React, {useEffect, useState} from 'react';

function Bookings(){
  const [bookings, setBookings] = useState([]);

  useEffect(()=> {
    const b = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(b);
  }, []);

  return (
    <div>
      <h3>Mes réservations</h3>
      {bookings.length===0 ? <p className="text-muted">Aucune réservation</p> :
        <div className="list-group">
          {bookings.map((bk,i)=>(
            <div key={i} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{bk.ref}</strong>
                <div className="text-muted small">Train {bk.trainId} — Siège {bk.seat}</div>
              </div>
              <div>
                <button className="btn btn-sm btn-outline-secondary">Détails</button>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
}

export default Bookings;
