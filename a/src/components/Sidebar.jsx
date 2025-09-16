import React, { useContext } from 'react'
import logo from '../assets/logo.png'
import { AiFillHome } from "react-icons/ai";
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Sidebar = () => {
const {logout} = useContext(AuthContext)
const navigate = useNavigate()

  const handleLogout = () => {
    logout();
    navigate('/');
  };
   
  return (
    <div className="h-screen w-64 bg-white font-medium text-black fixed flex flex-col shadow-lg">
      <div className="p-6 text-2xl font-bold">
        <img src={logo} alt="" />
      </div>

      <nav className="flex-1 p-4 space-y-3 ">
        <a href="/dashboard" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition">
          <AiFillHome /> Dashboard
        </a>
        <Link to="/user" className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition">
         Users
        </Link>
       
      </nav>

      <div className="p-4 border-t border-blue-400 text-sm text-center">
        <button onClick={()=> handleLogout()}>Logout</button>
      </div>
    </div>
  )
}

export default Sidebar
