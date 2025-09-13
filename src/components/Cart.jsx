import React from 'react';
import { useDispatch } from 'react-redux';
import { addProduct, removeProduct, increaseQuantity, decreaseQuantity } from '../Actions/productActions';

const Cart = (props) => {
  const dispatch = useDispatch();
  const { id, name, price, stock, image} = props;

  return (
    <div id='cart'>
        <img src={image} alt="" loading='lazy' />
        <p>Name: {name}</p>
        <p>Price: ₹{price}</p>
        <p>Stock: {stock}</p>
        

        <button onClick={() => dispatch(addProduct(id))}>Add to Cart</button>
        <button onClick={() => dispatch(removeProduct(id))}>Remove from Cart</button>

        <div id='lwr'>
          <button onClick={() => dispatch(increaseQuantity(id))}>Increase Quantity</button>
          <button onClick={() => dispatch(decreaseQuantity(id))}>Decrease Quantity</button>
        </div>
    </div>
  );
}

export default Cart;
