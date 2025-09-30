import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Results from './pages/Results';
import Detail from './pages/Detail';
import Payment from './pages/Payment';
import Confirm from './pages/Confirm';
import Bookings from './pages/Bookings';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminTrains from './pages/admin/AdminTrains';
import AdminUsers from './pages/admin/AdminUsers';
import NotFound from './pages/NotFound';

function App(){
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">RailFlow</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><Link className="nav-link" to="/bookings">Mes réservations</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/admin">Admin</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirm" element={<Confirm />} />
          <Route path="/bookings" element={<Bookings />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/trains" element={<AdminTrains />} />
          <Route path="/admin/users" element={<AdminUsers />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="text-center text-muted py-4">RailFlow © 2025 — Prototype</footer>
    </div>
  );
}

export default App;
