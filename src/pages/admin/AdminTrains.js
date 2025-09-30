import React, {useState} from 'react';
import store from '../../store';

function AdminTrains(){
  const [trains, setTrains] = useState(store.trains);
  const [form, setForm] = useState({code:'', from:'', to:'', depart:'', arrive:'', duration:'', price:0, seats:24});

  function addTrain(e){
    e.preventDefault();
    const id = trains.length ? Math.max(...trains.map(t=>t.id)) + 1 : 1;
    const t = {...form, id};
    const next = [...trains, t];
    setTrains(next);
    store.trains = next; // mutate in-memory store
    setForm({code:'', from:'', to:'', depart:'', arrive:'', duration:'', price:0, seats:24});
  }

  function removeTrain(id){
    const next = trains.filter(t=>t.id!==id);
    setTrains(next);
    store.trains = next;
  }

  return (
    <div>
      <h3>Gérer les trains</h3>
      <form onSubmit={addTrain} className="card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-3"><input required className="form-control" placeholder="Code" value={form.code} onChange={e=>setForm({...form,code:e.target.value})} /></div>
          <div className="col-md-3"><input required className="form-control" placeholder="From" value={form.from} onChange={e=>setForm({...form,from:e.target.value})} /></div>
          <div className="col-md-3"><input required className="form-control" placeholder="To" value={form.to} onChange={e=>setForm({...form,to:e.target.value})} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Depart" value={form.depart} onChange={e=>setForm({...form,depart:e.target.value})} /></div>
        </div>
        <div className="row g-2 mt-2">
          <div className="col-md-3"><input className="form-control" placeholder="Arrive" value={form.arrive} onChange={e=>setForm({...form,arrive:e.target.value})} /></div>
          <div className="col-md-3"><input className="form-control" placeholder="Duration" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} /></div>
          <div className="col-md-3"><input type="number" className="form-control" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value)})} /></div>
          <div className="col-md-3"><input type="number" className="form-control" placeholder="Seats" value={form.seats} onChange={e=>setForm({...form,seats:parseInt(e.target.value)})} /></div>
        </div>
        <div className="mt-2 text-end"><button className="btn btn-success">Ajouter</button></div>
      </form>

      <div className="list-group">
        {trains.map(t=>(
          <div key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{t.code}</strong> <div className="text-muted small">{t.from} → {t.to}</div>
            </div>
            <div>
              <button className="btn btn-sm btn-danger" onClick={()=>removeTrain(t.id)}>Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminTrains;
