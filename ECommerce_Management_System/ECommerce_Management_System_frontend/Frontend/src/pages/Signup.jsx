import React, { useState } from "react";
import {v4 as randomId} from "uuid"
import axios from "axios"
import toast from "react-hot-toast";
import {  useNavigate } from "react-router-dom";


const Signup = () => {
    let navigate = useNavigate()
    const [formData , SetFormData]=useState({
        username:"",
        email:"",
        password:"",
        confirmpassword:"",
    })

    const handleChange=(e)=>{
        const {name , value}=e.target;
        SetFormData(prev =>({
            ...prev,
            [name]:value,
        }))
        
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        if(formData.password !== formData.confirmpassword){
          toast.error("Password do not match!!")
          return;
        }


        const userData = {
            id:randomId(),
            username: formData.username,
            email:formData.email,
            password:formData.password,
            role:"user"
        }
        let alreadyExist = await axios.get(`http://localhost:5000/users?email=${formData.email}`,)
        console.log(alreadyExist)
        if(alreadyExist.data.length > 0){
            toast.error("user already exists")
        }
        else{
            try{

                let res = await axios.post("http://localhost:5000/users",userData)
                console.log(res)
                toast.success("User Registered Successfully")
                console.log("user registered", userData)
                navigate("/login")
                
                
            }catch (err){
                toast.error("Cannot Register")
            }
    
        }

        SetFormData({
            username:"",
            email:"",
            password:"",
            confirmpassword:"",
        })

    
        
    }
    const {username , email , password , confirmpassword}= formData
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 flex items-center justify-center px-4 relative overflow-hidden">

      {/* Background Blobs */}
      <div className="absolute w-80 h-80 bg-pink-500 rounded-full blur-3xl opacity-30 -top-16 -left-16"></div>
      <div className="absolute w-80 h-80 bg-cyan-400 rounded-full blur-3xl opacity-30 bottom-0 right-0"></div>

      {/* Signup Card */}
      <form className="relative z-10 w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8"
      onSubmit={handleSubmit}>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="h-20 w-20 rounded-full bg-white/20 flex items-center justify-center text-4xl shadow-lg">
            👤
          </div>
        </div>

        <h2 className="text-4xl font-bold text-center text-white">
          Create Account
        </h2>

        <p className="text-center text-gray-200 mt-2 mb-8">
          Join us today
        </p>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-white font-medium mb-2">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={username}
            onChange={handleChange}
            placeholder="Enter username"
            required
            className="w-full bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-300 transition"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-white font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            placeholder="Enter email"
            required
            className="w-full bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-300 transition"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-white font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={handleChange}
            placeholder="Enter password"
            required
            className="w-full bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-300 transition"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-white font-medium mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmpassword"
            value={confirmpassword}
            onChange={handleChange}
            placeholder="Confirm password"
            required
            className="w-full bg-white/20 text-white placeholder-gray-300 border border-white/30 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-300 transition"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300 hover:scale-105"
        >
          Create Account
        </button>

        {/* Login Link */}
        <p className="text-center text-gray-200 mt-6">
          Already have an account?
          <span className="text-cyan-300 hover:text-cyan-200 cursor-pointer font-semibold ml-2"
          onClick={()=>navigate("/login")}>
            login
          </span>
        </p>

      </form>
    </div>
  );
};

export default Signup;