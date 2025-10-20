import React from 'react';

export default function Billing(){
  const sample = [
    {id:1, customer:'Ali Khan', amount: 1500, status:'Paid'},
    {id:2, customer:'Fatima Begum', amount: 800, status:'Due'},
  ];
  return (
    <div>
      <div className="card">
        <h3>Billing</h3>
        <table className="table">
          <thead><tr><th>#</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {sample.map(s=>(
              <tr key={s.id}><td>{s.id}</td><td>{s.customer}</td><td>{s.amount}</td><td>{s.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
