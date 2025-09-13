import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const Search = ({ settemp }) => {
  const arr = useSelector((state) => state.redProd.value);
  const [res, setres] = useState("");
  const [price, setprice] = useState("");

  useEffect(() => {
    settemp(arr);
  }, [arr]);

  function filterData(nameVal, priceVal) {
    let filtered = arr;

    if (nameVal) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().startsWith(nameVal.toLowerCase())
      );
    }

    if (priceVal) {
      filtered = filtered.filter((item) => item.price <= Number(priceVal));
    }

    settemp(filtered);
  }

  function changeHandler(e) {
    const value = e.target.value;
    setres(value);
    filterData(value, price);
  }

  function priceHandler(e) {
    const value = e.target.value;
    setprice(value);
    filterData(res, value);
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
      <input
        type="text"
        placeholder="search by name..."
        value={res}
        onChange={changeHandler}
      />

      <input
        type="number"
        placeholder="max price..."
        value={price}
        onChange={priceHandler}
      />
    </div>
  );
};

export default Search;
