import React from 'react';
import { Link } from 'react-router-dom';
import store from '../../store';

function AdminDashboard(){
  return (
    <div>
      <h3>Admin Dashboard</h3>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Trains</h5>
            <p>{store.trains.length} trains</p>
            <Link to="/admin/trains" className="btn btn-sm btn-primary">Gérer</Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Utilisateurs</h5>
            <p>{store.users.length} users</p>
            <Link to="/admin/users" className="btn btn-sm btn-primary">Gérer</Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Réservations</h5>
            <p>Stockées localement (simulées)</p>
            <a href="/bookings" className="btn btn-sm btn-primary">Voir</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
