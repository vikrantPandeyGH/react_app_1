import { setter } from "../reducers/listSlice";

export const addProduct = function (id) {
  return function (dispatch, getState) {
    const products = getState().redProd.value;
    const list = getState().list.value;

    const obj = products.find((item) => item.id === id);
    const res = list.find((item) => item.id === id);

    let temp;
    if (res) {
      temp = list.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      temp = [...list, { ...obj, quantity: 1 }];
    }

    dispatch(setter(temp));
  };
};

export const removeProduct = function (id) {
  return function (dispatch, getState) {
    const list = getState().list.value;
    const res = list.find((item) => item.id === id);

    let temp;
    if (res && res.quantity > 1) {
      temp = list.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
    } else {
      temp = list.filter((item) => item.id !== id);
    }

    dispatch(setter(temp));
  };
};

export const clearcart = function () {
  return function (dispatch, getState) {
    dispatch(setter([]));
  };
};

export const increaseQuantity = function (id) {
  return function (dispatch, getState) {
    const list = getState().list.value;

    const temp = list.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );

    dispatch(setter(temp));
  };
};

export const decreaseQuantity = function (id) {
  return function (dispatch, getState) {
    const list = getState().list.value;
    const res = list.find((item) => item.id === id);

    let temp;
    if (res && res.quantity > 1) {
      temp = list.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
    } else {
      temp = list.filter((item) => item.id !== id);
    }

    dispatch(setter(temp));
  };
};
