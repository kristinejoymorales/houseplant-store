import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increaseQty, decreaseQty, removeFromCart } from '../redux/actions/cartActions';
import Header from './Header';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const cartItems = useSelector(state => state.items);
  const dispatch = useDispatch();

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <>
      <Header />
      <h2>Your Cart</h2>
      <p>Total Items: {totalQty}</p>
      <p>Total Cost: ₱{totalCost}</p>
      <div className="cart-list">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.img} alt={item.name} />
            <h4>{item.name}</h4>
            <p>₱{item.price}</p>
            <p>Qty: {item.quantity}</p>
            <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
            <button onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
          </div>
        ))}
      </div>
      <button onClick={() => alert('Coming Soon')}>Checkout</button>
      <Link to="/products">
        <button>Continue Shopping</button>
      </Link>
    </>
  );
};

export default CartPage;
