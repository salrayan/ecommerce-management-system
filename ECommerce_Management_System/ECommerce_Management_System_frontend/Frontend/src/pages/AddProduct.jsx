import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { v4 as randomId } from "uuid";

const AddProduct = () => {
  const navigate = useNavigate();

  const [productData, setProductData] = useState({
    p_name: "",
    p_desc: "",
    p_image: "",
    p_price: "",
  });

  const { p_name, p_desc, p_image, p_price } = productData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const allData = {
      ...productData,
      id: randomId(),
    };

    console.log(allData);

    let res = await axios.post("http://localhost:5000/products",allData);
    console.log(res)
    if(res.status == 201){
        toast.success("Product Added Successfully")
        navigate("/")
    }else{
        toast.error("Not able to add the Product")
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 flex justify-center items-center px-4 py-10">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-8"
      >
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          📦 Add New Product
        </h2>

        {/* Product Name */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-semibold">
            Product Name
          </label>

          <input
            type="text"
            name="p_name"
            value={p_name}
            placeholder="Enter Product Name"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Description */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-semibold">
            Product Description
          </label>

          <textarea
            rows="4"
            name="p_desc"
            value={p_desc}
            placeholder="Enter Product Description"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl resize-none outline-none focus:ring-2 focus:ring-cyan-500"
          ></textarea>
        </div>

        {/* Image URL */}
        <div className="mb-5">
          <label className="block mb-2 text-gray-700 font-semibold">
            Product Image URL
          </label>

          <input
            type="text"
            name="p_image"
            value={p_image}
            placeholder="Enter Image URL"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Price */}
        <div className="mb-8">
          <label className="block mb-2 text-gray-700 font-semibold">
            Price (₹)
          </label>

          <input
            type="number"
            name="p_price"
            value={p_price}
            placeholder="Enter Product Price"
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:from-cyan-600 hover:to-blue-700 hover:scale-105 transition duration-300"
        >
          ➕ Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;