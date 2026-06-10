import React, { useEffect, useState } from 'react';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/orders')
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className='list-product'>
      <h1>Liste de toutes les commandes</h1>

      <div className="listproduct-format-main">
        <p>Nom Client</p>
        <p>Numéro Tel</p>
        <p>Articles</p>
        <p>Prix Total</p>
      </div>

      <div className="listproduct-allproducts">
        {orders.filter(order => order.products.length > 0).map((order, idx) => (
          <div key={idx} className="listproduct-format-main listproduct-format">
            <p>{order.clientName}</p>
            <p>{order.phone}</p>
            <div className="">
              {order.products.map((prod, i) => (
                <p key={i}>
                  {prod.name} X {prod.quantity} 
                </p>
              ))}
            </div>
            <p>
             {order.products.reduce((sum, prod) => sum + prod.price * prod.quantity, 0)} DT
            </p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
