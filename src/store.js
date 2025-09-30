/*
Simple in-memory store for prototype.
This simulates trains, users, bookings.
*/
const store = {
  trains: [
    {id:1, code:'TR-102', from:'Kinshasa', to:'Lubumbashi', depart:'08:00', arrive:'17:30', duration:'9h30', price:45, seats:24},
    {id:2, code:'TR-307', from:'Kinshasa', to:'Lubumbashi', depart:'10:30', arrive:'20:00', duration:'9h30', price:38, seats:24},
    {id:3, code:'TR-205', from:'Kinshasa', to:'Lubumbashi', depart:'13:00', arrive:'22:15', duration:'9h15', price:52, seats:24},
  ],
  users: [
    {id:1, name:'Admin', email:'admin@example.com', role:'admin'},
    {id:2, name:'Client Demo', email:'client@example.com', role:'user'}
  ],
  bookings: []
};

export default store;
