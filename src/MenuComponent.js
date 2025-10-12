import { useState } from 'react';


export default function MenuComponent() {
  const [activeTab, setActiveTab] = useState('coffee');

  const menuData = {
    coffee: [
      { name: 'Espresso', description: 'Rich, bold shot of Italian tradition', price: '$3.50' },
      { name: 'Cappuccino', description: 'Velvety foam meets robust espresso', price: '$4.50' },
      { name: 'Flat White', description: 'Smooth microfoam with a double shot', price: '$4.75' },
      { name: 'Americano', description: 'Classic espresso diluted to perfection', price: '$3.75' },
      { name: 'Mocha', description: 'Decadent chocolate-espresso indulgence', price: '$5.00' },
    ],
    food: [
      { name: 'Croissant', description: 'Rich, bold shot of Italian tradition', price: '$3.50' },
      { name: 'Avocado Toast', description: 'Rich, bold shot of Italian tradition', price: '$8.50' },
      { name: 'Bagel & Cream Cheese', description: 'Rich, bold shot of Italian tradition', price: '$5.00' },
      { name: 'Breakfast Sandwich', description: 'Rich, bold shot of Italian tradition', price: '$7.50' },
      { name: 'Greek Yogurt Parfait', description: 'Rich, bold shot of Italian tradition', price: '$6.50' }
    ]
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1 className="menu-title">Menu</h1>
      </div>

      <div className="tab-buttons">
        <button
          className={`tab-button ${activeTab === 'coffee' ? 'active' : ''}`}
          onClick={() => setActiveTab('coffee')}
        >
          Coffee
        </button>
        <button
          className={`tab-button ${activeTab === 'food' ? 'active' : ''}`}
          onClick={() => setActiveTab('food')}
        >
          Food
        </button>
      </div>

      <div className="menu-content">
        {/* <h2 className="menu-section-title">
          {activeTab === 'coffee' ? 'Coffee Selection' : 'Food Selection'}
        </h2> */}
        <div className="menu-items">
          {menuData[activeTab].map((item, index) => (
            <div key={index} className="menu-item">
              <span className="item-name">{item.name}</span>
              <span className='item-description'>{item.description}</span>
              <span className="item-price">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}