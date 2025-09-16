import React from 'react'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const Navigate = useNavigate();
  return (
    <div className='flex w-[100%] relative mt-5'>
      <img src={logo} className='w-[30vh]'></img>
      <button onClick={()=>Navigate('/login')} className='absolute right-0 bg-blue-500 text-white px-10 py-1 rounded-lg'>Login</button>
      
    </div>
  )
}

export default Navbar
