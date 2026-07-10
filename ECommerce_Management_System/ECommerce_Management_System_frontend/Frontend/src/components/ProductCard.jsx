import React, { useContext } from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../context/Auth";
import axios from "axios";
import toast from "react-hot-toast";
import ProductDetails from "../pages/ProductDetails";

const ProductCard = ({ product, onDelete }) => {
    let {user} = useContext(AuthContext)

    const addToCart = async()=>{
        try{
            const existing = await axios.get(`http://localhost:5000/cart?userId=${user.id}&productId=${product.id}`)
            console.log("clicked",product)
            console.log("existing",existing.data)

            if(existing.data.length > 0){
                toast.error("Product already exists in cart")
                return
            }
           const cartItem = {
            userId: user.id,
  productId: product.id, // original product id
  p_name: product.p_name,
  p_desc: product.p_desc,
  p_image: product.p_image,
  p_price: product.p_price,
  quantity: 1,
};

            const res = await axios.post("http://localhost:5000/cart",cartItem)

            if(res.status === 201){
                toast.success("Product added to cart")
            }
        }catch(err){
            toast.error("Failed to add product")
        }
    }
  return (
    
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:-translate-y-2">

      {/* Product Image */}
      <div className="h-56 bg-gray-100 overflow-hidden">
        <img
          src={product?.p_image}
          alt={product?.p_name}
          className="w-full h-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 truncate">
          {product?.p_name}
        </h3>

        <p className="text-gray-600 text-sm mt-2 line-clamp-3">
          {product?.p_desc}
        </p>

        <h4 className="text-2xl font-bold text-cyan-600 mt-4">
          ₹{product?.p_price}
        </h4>

       

          
          {/* Buttons */}
       <div className="flex items-center justify-between mt-6">
  {/* View Button */}
   {user?.role !== "admin" && (
    <>
  <NavLink to={`/details/${product.id}`}>
    <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
      <FaEye />
      View
    </button>
  </NavLink>

  
    
  
  <button
  onClick={addToCart}
  className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-3 rounded-lg text-sm"
>
  🛒 Add to Cart
</button>
  </>
)}

  {user?.role === "admin" && (
    <div className="flex items-center gap-3">
      <NavLink to={`/update/${product.id}`}>
        <button className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg transition">
          <FaEdit />
          Edit
        </button>
      </NavLink>

      <button
        onClick={() => onDelete(product.id)}
        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
      >
        <FaTrash />
        Delete
      </button>
      {/* <ProductDetails cart={addToCart}/> */}
    </div>
  )}
</div>
      </div>
    </div>
  );
};

export default ProductCard;