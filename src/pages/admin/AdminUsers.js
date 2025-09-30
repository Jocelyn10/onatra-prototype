import React, {useState} from 'react';
import store from '../../store';

function AdminUsers(){
  const [users, setUsers] = useState(store.users);
  const [form, setForm] = useState({name:'', email:'', role:'user'});

  function addUser(e){
    e.preventDefault();
    const id = users.length ? Math.max(...users.map(u=>u.id)) + 1 : 1;
    const u = {...form, id};
    const next = [...users, u];
    setUsers(next);
    store.users = next;
    setForm({name:'', email:'', role:'user'});
  }

  function removeUser(id){
    const next = users.filter(u=>u.id!==id);
    setUsers(next);
    store.users = next;
  }

  return (
    <div>
      <h3>Gérer les utilisateurs</h3>
      <form onSubmit={addUser} className="card p-3 mb-3">
        <div className="row g-2">
          <div className="col-md-4"><input required className="form-control" placeholder="Nom" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
          <div className="col-md-4"><input required className="form-control" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
          <div className="col-md-2">
            <select className="form-select" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div className="col-md-2 text-end"><button className="btn btn-success">Ajouter</button></div>
        </div>
      </form>

      <div className="list-group">
        {users.map(u=>(
          <div key={u.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{u.name}</strong> <div className="text-muted small">{u.email} — {u.role}</div>
            </div>
            <div>
              <button className="btn btn-sm btn-danger" onClick={()=>removeUser(u.id)}>Supprimer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminUsers;
