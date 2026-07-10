import React, { useContext, useState } from "react";
import { v4 as randomId } from 'uuid';
import toast from "react-hot-toast"
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Auth";

 


const Login = () => {
  let {login, logout} =useContext(AuthContext)
    let navigate = useNavigate()
    const [formData , setFormData]=useState({
        email:"",
        password:"",
        role:"",

    })

    const handleChange = (e)=>{
        const {name,value} = e.target;
        setFormData(prev =>({
            ...prev,
            [name]:value,
        }))
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        const userData = {
            email:formData.email,
            password:formData.password,
            role:formData.role,
        };

        let res = await axios.get(`http://localhost:5000/users?email=${email}&password=${password}&role=${role}`,)
        console.log(res.data)

        if(res.data.length > 0){
          login(res.data[0]);
          toast.success("Login Successfull")
          navigate("/")
          
        }else{
          toast.error("User Not found")
        }


        setFormData({
          email:"",
          password:"",
          role:"",
        })
    

  
}

    

    const {email,password,role} = formData


    return (
        
        <div className="min-h-screen bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 flex items-center justify-center px-4 overflow-hidden relative">
        
            
      {/* Background Blobs */}
      <div className="absolute w-80 h-80 bg-pink-500 rounded-full blur-3xl opacity-30 -top-16 -left-16"></div>
      <div className="absolute w-80 h-80 bg-cyan-400 rounded-full blur-3xl opacity-30 bottom-0 right-0"></div>

      {/* Login Card */}
      <form className="relative z-10 w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8"
      onSubmit={handleSubmit}
      >

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-white/20 flex items-center justify-center text-4xl shadow-lg">
            🔐
          </div>
        </div>

        <h2 className="text-4xl font-bold text-center text-white mb-2">
          Welcome Back
        </h2>

        <p className="text-center text-gray-200 mb-8">
          Login to continue
        </p>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-white font-medium mb-2">
            Email
          </label>
          <input
          onChange={handleChange}
          type="email"
          name="email"
          value={email}
          placeholder="Enter your email"
          className="w-full bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-300 transition"
          />
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block text-white font-medium mb-2">
            Password
          </label>
          <input
            onChange={handleChange}
            type="password"
            name="password"
            value={password}
            placeholder="Enter your password"
            className="w-full bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-300 transition"
          />
        </div>

        {/* Role */}
        <div className="mb-7">
          <label className="block text-white font-medium mb-3">
            Login As
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 rounded-xl p-3 cursor-pointer transition border border-white/20">
              <input
              onChange={handleChange}
              type="radio"
              name="role"
              value="admin"
              checked={role ==="admin"}
              className="accent-cyan-400"
              />
              <span className="text-white font-semibold">Admin</span>
            </label>

            <label className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 rounded-xl p-3 cursor-pointer transition border border-white/20">
              <input
              onChange={handleChange}
              type="radio"
              name="role"
              value="user"
              checked={role === "user"}
              className="accent-cyan-400"
              />
              <span className="text-white font-semibold">User</span>
            </label>
          </div>
        </div>

        {/* Login Button */}
        <button
          className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white font-bold py-3 rounded-xl transition duration-300 shadow-xl hover:scale-105"
          >
          Login
        </button>
            

        {/* Footer */}
        <p className="text-center text-gray-200 mt-6 text-sm">
          Secure Login • Protected Access
        </p>

      </form>
    </div>
  );
};

export default Login;