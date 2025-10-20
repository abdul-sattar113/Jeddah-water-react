import React from 'react';

export default function Dashboard(){
  return (
    <div>
      <div className="card">
        <h3>Overview</h3>
        <p className="small">Total Customers: <strong>120</strong></p>
        <p className="small">Today's Readings: <strong>3500 L</strong></p>
        <p className="small">Pending Bills: <strong>12</strong></p>
      </div>
      <div className="card">
        <h4>Recent Activity</h4>
        <ul>
          <li>Customer #23 paid invoice</li>
          <li>New reading added for zone A</li>
        </ul>
      </div>
    </div>
  );
}
