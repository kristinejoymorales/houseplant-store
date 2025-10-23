import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/actions/cartActions';
import './ProductPage.css';
import Header from './Header';

const plants = [
  { id: 1, name: 'Snake Plant', price: 300, category: 'Low Light', img: '/images/snake.png' },
  { id: 2, name: 'Peace Lily', price: 350, category: 'Flowering', img: '/images/lily.png' },
  { id: 3, name: 'Succulent', price: 150, category: 'Drought Tolerant', img: '/images/succulent.png' },
  { id: 4, name: 'Fiddle Leaf Fig', price: 500, category: 'Statement', img: '/images/fig.png' },
  { id: 5, name: 'Spider Plant', price: 250, category: 'Air Purifying', img: '/images/spider.png' },
  { id: 6, name: 'Aloe Vera', price: 200, category: 'Medicinal', img: '/images/alovera.png' },
];

const ProductPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.items);

  const isInCart = (id) => cartItems.some(item => item.id === id);

  return (
    <>
      <Header />
      <h2>Shop Our Plants</h2>
      <div className="categories">
        {['Low Light', 'Flowering', 'Drought Tolerant'].map(cat => (
          <h3 key={cat}>{cat}</h3>
        ))}
      </div>
      <div className="product-grid">
        {plants.map(plant => (
          <div key={plant.id} className="plant-card">
            <img src={plant.img} alt={plant.name} />
            <h4>{plant.name}</h4>
            <p>₱{plant.price}</p>
            <button
              disabled={isInCart(plant.id)}
              onClick={() => dispatch(addToCart(plant))}
            >
              {isInCart(plant.id) ? 'Added' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductPage;
