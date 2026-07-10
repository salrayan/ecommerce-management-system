import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

const Products = () => {

  const [allProduct , setAllProduct] = useState([])

  const getAllProduct = async(e)=>{
    let res = await axios.get("http://localhost:5000/products")
    setAllProduct(res.data)

  }
  let handleDelete = async(id) =>{
    let res = await axios.delete(`http://localhost:5000/products/${id}`)
    console.log(res)
    let newData = allProduct.filter(product =>{
      product.id !=id
    })
    setAllProduct(newData)
  }

  useEffect(()=>{
    getAllProduct()
  },[handleDelete])

  
  return (
    <div className="min-h-screen bg-gray-100 p-8">
  <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
    🛍️ Our Products
  </h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
    {allProduct?.map((product,i) => (
      <ProductCard
        key={i}
        product={product}
        onDelete={handleDelete}
      />
    ))}
  </div>
</div>
  )
}

export default Products
