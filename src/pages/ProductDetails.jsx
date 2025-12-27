import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [xog, setXog] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setXog(res.data))
      .catch((err) => console.log(err));
  }, [id]);


  return (
    <div className="p-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 px-4 py-2 bg-gray-700 text-white"
      >
        Back
      </button>

      <div className="flex gap-10">
    
{ xog && (
  <img className="w-80 h-80 object-contain" src={xog.image} alt={xog.name || "Product"} />
)}

        <div>
  {xog ? (
    <>
      <h1 className="text-3xl font-bold">{xog.title}</h1>
      <p className="mt-3 text-gray-600">{xog.description}</p>
      <h2 className="text-green-600 text-2xl mt-4">${xog.price}</h2>
      <p className="mt-2">Category: {xog.category}</p>
      <button
        onClick={() => alert("Added to cart 🛒")}
        className="bg-blue-600 hover:bg-blue-800 text-white py-2 px-4 rounded mt-4"
      >
        Add to Cart
      </button>
    </>
  ) : (
    <p>Loading product details...</p>
  )}
</div>

      </div>
    </div>
  );
}

export default ProductDetails;
