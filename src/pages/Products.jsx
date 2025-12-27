import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Products() {
  const [xog, setXog] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setXog(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <h1 className="ml-10 mt-20 text-2xl font-bold">Products page</h1>

      <div className="grid grid-cols-4 gap-10 p-10">
        {xog.map((xog) => (
          <div key={xog.id} className="shadow-lg p-5">
            <img className="w-80 h-80 object-contain" src={xog.image} alt={xog.title} />
            <h2 className="font-bold mt-2">{xog.title}</h2>
            <h1 className="text-green-600">${xog.price}</h1>
            <p>{xog.category}</p>

            <button
              onClick={() => navigate(`/productdetails/${xog.id}`)}
              className="mt-3 px-4 py-2 bg-amber-950 text-white"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;
