import { useMutation } from '@tanstack/react-query';
import React from 'react'
import { useForm } from "react-hook-form"
import { loginUser } from '../lib/login'
import toast from 'react-hot-toast';
import {privetRoute as PrivetRoute } from '../routers/PrivetRoute'
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../lib/store/useAuthStore';
function LoginPage() {
    let { login } = useAuthStore();
    let navigate = useNavigate()
  const {

    register,
    handleSubmit,
    formState: { errors },
  } = useForm()







  // mutatition end


 const onSubmit =async (data) => {
  // let res = loginUser(data)
  // console.log(res);
  console.log(data);
  try {

   let res = await login(data)
   if(res){
     navigate('/dashbord')
    toast.success('Login succesful')

   }else{
    toast.error('Login Failed')

   }
  } catch (error) {
    toast.error('somthing went erong')
  }
  
 }




  return (
    <div>
          <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login to Your Account
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" {...register("email")} required
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" {...register("password")} required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <a href="#" className="text-blue-500 hover:underline text-sm">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold" 
          >
          Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-1 border-gray-300" />
          <span className="mx-3 text-gray-400">OR</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Social Login */}
        <div className="flex gap-4">
          <button className="flex-1 py-2 border rounded-lg hover:bg-gray-100 transition">
            Login with Google
          </button>
          <button className="flex-1 py-2 border rounded-lg hover:bg-gray-100 transition">
            Login with Facebook
          </button>
        </div>

        {/* Signup Link */}
        <p className="text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <a href="#" className="text-blue-500 hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
    <PrivetRoute/>
    </div>
  )
}

export default LoginPage