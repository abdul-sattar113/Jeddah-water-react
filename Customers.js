import React, { useState } from 'react';

const SAMPLE = [
  {id:1, name:'Ali Khan', address:'Zone A', phone:'0300-0000001'},
  {id:2, name:'Fatima Begum', address:'Zone B', phone:'0300-0000002'},
];

export default function Customers(){
  const [list, setList] = useState(SAMPLE);
  const [name, setName] = useState('');
  const add = ()=> {
    if(!name) return;
    const id = list.length + 1;
    setList([...list, {id, name, address:'-', phone:'-'}]);
    setName('');
  }
  return (
    <div>
      <div className="card">
        <h3>Customers</h3>
        <table className="table">
          <thead><tr><th>#</th><th>Name</th><th>Address</th></tr></thead>
          <tbody>
            {list.map(c=>(
              <tr key={c.id}><td>{c.id}</td><td>{c.name}</td><td>{c.address}</td></tr>
            ))}
          </tbody>
        </table>
        <div style={{marginTop:12}}>
          <input placeholder="New customer name" value={name} onChange={e=>setName(e.target.value)} />
          <button onClick={add} style={{marginLeft:8}}>Add</button>
        </div>
      </div>
    </div>
  );
}
