import React from "react";
import { FaTrash } from "react-icons/fa";

const CartCard = ({ product, onIncrease, onDecrease, onRemove }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6">

      {/* Product Image */}
      <img
        src={product.p_image}
        alt={product.p_name}
        className="w-40 h-40 object-cover rounded-xl"
      />

      {/* Product Details */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold">
          {product.p_name}
        </h2>

        <p className="text-gray-600 mt-2">
          {product.p_desc}
        </p>

        <h3 className="text-2xl font-bold text-cyan-600 mt-4">
          ₹{product.p_price}
        </h3>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-3">
        <button 
        onClick={()=> onDecrease(product)}
        className="bg-gray-200 px-3 py-1 rounded-lg">-</button>

        <span className="font-bold text-lg">
          {product.quantity}
        </span>

        <button 
        onClick={()=> onIncrease(product)}
        className="bg-gray-200 px-3 py-1 rounded-lg">+</button>
      </div>

      {/* Remove */}
      <button 
      onClick={()=> onRemove(product.id)}
      className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg">
        <FaTrash />
      </button>

    </div>
  );
};

export default CartCard;