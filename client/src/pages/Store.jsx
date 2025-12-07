import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Store = () => {
  const { user, refreshProfile } = useAuth();
  const [items, setItems] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/store/items');
            const data = await res.json();
            setItems(data);
        } catch (e) { console.error(e); }
    };
    fetchItems();
  }, []);

  const buyItem = async (itemId) => {
      if (!user) {
          setMessage("Please login first.");
          return;
      }
      try {
          const res = await fetch('http://localhost:3001/api/store/buy', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ userId: user.id, itemId })
          });
          const data = await res.json();
          if (data.success) {
              setMessage("Purchase successful!");
              refreshProfile();
          } else {
              setMessage(data.error || "Purchase failed.");
          }
      } catch (e) {
          setMessage("Error purchasing item.");
      }
  };

  const isOwned = (itemId) => {
      return user?.Inventories?.some(inv => inv.itemId === itemId);
  };

  return (
    <div>
      <h2>Store</h2>
      <p>Spend your hard-earned coins!</p>
      {message && <div style={{color: message.includes('success') ? 'green' : 'red', marginBottom: '1rem'}}>{message}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {Object.entries(items).map(([id, item]) => (
              <div key={id} style={{ border: '1px solid var(--primary-color)', padding: '1rem', borderRadius: '8px' }}>
                  <h3>{id.replace(/-/g, ' ').toUpperCase()}</h3>
                  <p>Type: {item.type}</p>
                  <p>Cost: {item.cost} Coins</p>
                  {isOwned(id) ? (
                      <button disabled>Owned</button>
                  ) : (
                      <button onClick={() => buyItem(id)}>Buy</button>
                  )}
              </div>
          ))}
      </div>
    </div>
  );
};

export default Store;
