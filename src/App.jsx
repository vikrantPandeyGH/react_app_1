import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Suspense, lazy } from "react";

const Cart = lazy(() => import("./components/Cart"));
const Navbar = lazy(() => import("./components/Navbar"));
const Form = lazy(() => import("./components/Form"));
const Search = lazy(() => import("./components/Search"));

const App = () => {
  const arr = useSelector((state) => state.redProd.value);
  const [temp, settemp] = useState(arr);

   const [currentPage, setCurrentPage] = useState(1);
   const itemsPerPage = 4;

  useEffect(() => {
    settemp(arr);
    setCurrentPage(1);
  }, [arr]);


  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = temp.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div id="main">
        <Search settemp={settemp} />
        <Form />
        <Navbar />
        <div id="lower">
          {temp.map((item, idx) => (
            <Cart
              id={item.id}
              name={item.name}
              price={item.price}
              stock={item.stock}
              image={item.image}
              key={idx}
            />
          ))}
        </div>

        <div style={{ marginTop: "10px" }}>
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          <span style={{ margin: "0 10px" }}>{currentPage}</span>

          <button
            onClick={() =>
              setCurrentPage((prev) =>
                prev < Math.ceil(temp.length / itemsPerPage) ? prev + 1 : prev
              )
            }
            disabled={currentPage === Math.ceil(temp.length / itemsPerPage)}
          >
            Next
          </button>
        </div>


      </div>
    </Suspense>
  );
};

export default App;
