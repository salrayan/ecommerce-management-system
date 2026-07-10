import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { FaArrowLeft, FaShoppingCart, FaBolt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/Auth";
import toast from "react-hot-toast";

const ProductDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const getProduct = async () => {
    const res = await axios.get(`http://localhost:5000/products/${id}`)
    setProduct(res.data);
  };

  

  useEffect(() => {
    getProduct();
  }, [id]);

  let{user}= useContext(AuthContext)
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
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-cyan-100 py-10 px-6">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-gray-800 hover:bg-black text-white px-5 py-2 rounded-lg shadow-lg mb-8 transition"
      >
        <FaArrowLeft />
        Back
      </button>

      {/* Product Card */}
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        <div className="grid md:grid-cols-2">

          {/* Image */}
          <div className="bg-gray-100 flex items-center justify-center p-8">
            <img
              src={product?.p_image}
              alt={product?.p_name}
              className="w-full max-h-[500px] object-contain hover:scale-105 transition duration-500"
            />
          </div>

          {/* Details */}
          <div className="p-10 flex flex-col justify-center">

            <h1 className="text-4xl font-bold text-gray-800">
              {product?.p_name}
            </h1>

            <p className="text-gray-600 mt-6 leading-7 text-lg">
              {product?.p_desc}
            </p>

            <div className="mt-8">
              <span className="text-5xl font-bold text-cyan-600">
                ₹{product?.p_price}
              </span>
            </div>

            

            <div className="mt-10 flex gap-5">

              <button 
              onClick={addToCart}
           
            
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold transition shadow-lg">
                <FaShoppingCart />
                Add to Cart
              </button>

              <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition shadow-lg">
                <FaBolt />
                Buy Now
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;