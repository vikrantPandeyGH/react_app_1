import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearcart } from '../Actions/productActions';

const Navbar = () => {
  const list = useSelector(state => state.list.value);
  const [totalPrice, setTotalPrice] = useState(0);
  const dispatch = useDispatch();

  
  useEffect(() => {
    const price = list.reduce((sum, { price, quantity }) => sum + price * quantity, 0);
    setTotalPrice(price);
  }, [list]);

  
  const totalItems = list.reduce((acc, { quantity}) => acc + quantity, 0);

  return (
    <div id="navbar">
      <button onClick={() => dispatch(clearcart())}>Clear Cart</button>
      <p>Total Price: {totalPrice.toFixed(2)}</p>
      <p>Total Cart Items: {totalItems}</p>
    </div>
  );
};

export default Navbar;

