import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import CartCard from '../components/navComponents/CartCard'
import { AuthContext } from '../context/Auth'

const Cart = () => {
    const [cart , setCart]=useState([])
    const {user} = useContext(AuthContext)

    const total = cart.reduce((sum , product)=>{
      return sum + Number(product.p_price)* product.quantity;
    },0)

    let getCart = async()=>{
        let res = await axios.get(`http://localhost:5000/cart?userId=${user.id}`)
        console.log(res.data)
        setCart(res.data)
    }
    useEffect(()=>{
      if(user){
        
        getCart()

      }
    },[user])

    const increaseQuantity = async(product)=>{
      const updateProduct = {
        ...product, quantity: product.quantity + 1,
      }

      await axios.put(`http://localhost:5000/cart/${product.id}`,updateProduct)
      getCart();
    }


    const decreaseQuantity = async(product)=>{
      if(product.quantity ===1) return
      const updateProduct = {
        ...product , quantity: product.quantity - 1,

      }

      await axios.put(`http://localhost:5000/cart/${product.id}`,updateProduct)
      getCart()
    }

    const removeFromCart = async(id)=>{
      await axios.delete(`http://localhost:5000/cart/${id}`)
      getCart()
    }
    return (
  <div className="min-h-screen bg-gray-100 py-10 px-6">
    <div className="max-w-6xl mx-auto">

      <h1 className="text-4xl font-bold text-center mb-10">
        🛒 My Cart
      </h1>

      {cart.length === 0 ? (
        <h2 className="text-center text-gray-500 text-xl">
          Your cart is empty 😔
        </h2>
      ) : (
        <>
          {/* Cart Items */}
          <div className="space-y-6">
            {cart.map((product) => (
              <CartCard
                key={product.id}
                product={product}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          {/* Total Section */}
          <div className="mt-8 bg-white shadow-lg rounded-2xl p-6 flex justify-between items-center">
            <h2 className="text-3xl font-bold text-gray-800">
              Total: ₹{total}
            </h2>

            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}

    </div>
  </div>
);
}

export default Cart
