import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Header = () => {
  const cartItems = useSelector(state => state.items);
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header>
      <Link to="/products">Products</Link> |{' '}
      <Link to="/cart">Cart 🛒 ({totalQty})</Link>
    </header>
  );
};

export default Header;
