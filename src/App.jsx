import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [selected, setSelected] = useState(null);

  const menu = [
    { id: 1, name: 'Espresso', price: '₹80', desc: 'Strong and bold classic espresso.' },
    { id: 2, name: 'Cappuccino', price: '₹120', desc: 'Espresso with steamed milk and foam.' },
    { id: 3, name: 'Latte', price: '₹130', desc: 'Smooth blend of espresso and steamed milk.' },
    { id: 4, name: 'Mocha', price: '₹140', desc: 'Espresso, chocolate, and steamed milk.' },
    { id: 5, name: 'Cold Brew', price: '₹110', desc: 'Chilled, slow-brewed coffee.' },
  ];

  return (
    <div className="container">
      <header>
        <h1>Coffee Haven</h1>
        <p>Your daily dose of happiness!</p>
      </header>
      <section>
        <h2>Our Menu</h2>
        <div className="menu-list">
          {menu.map(item => (
            <div className="menu-item" key={item.id} onClick={() => setSelected(item)}>
              <h3>{item.name} <span>{item.price}</span></h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        {selected && (
          <div className="overlay" onClick={() => setSelected(null)}>
            <div className="panel" onClick={e => e.stopPropagation()}>
              <button className="close" onClick={() => setSelected(null)}>X</button>
              <h2>{selected.name}</h2>
              <p>{selected.desc}</p>
              <p><strong>Price:</strong> {selected.price}</p>
            </div>
          </div>
        )}
      </section>
      <footer>
        <p>Visit us at: 123 Brew Street, Coffee City</p>
        <p>Contact: 98765 43210 | coffeehaven@email.com</p>
        <p>© 2025 Coffee Haven</p>
      </footer>
    </div>
  );
}

export default App;

// ...existing code...
