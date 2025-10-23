export const addToCart = (plant) => ({
  type: 'ADD_TO_CART',
  payload: plant,
});

export const increaseQty = (id) => ({
  type: 'INCREASE_QTY',
  payload: id,
});

export const decreaseQty = (id) => ({
  type: 'DECREASE_QTY',
  payload: id,
});

export const removeFromCart = (id) => ({
  type: 'REMOVE_FROM_CART',
  payload: id,
});
