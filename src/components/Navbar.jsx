import React from 'react'
import { Menu, X } from "lucide-react";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'


function Navbar() {
     const[isOpen, setIsOpen] = useState(false);
     const toggleMenu = () => setIsOpen(!isOpen);

     const navigate=useNavigate();
  return (
   <>
<div className='flex justify-around bg-lime-200 shadow'>

   <div>
<h3 className='text-4xl font-semibold p-8'>Dance4Ever</h3>
   </div>

   <div>
    <ul className='md:flex hidden mt-10'>
        <li className='text-xl font-semibold px-10 cursor-pointer hover:text-gray-700 ' onClick={() => navigate("/")}>Home</li>
        <li  className='text-xl font-semibold px-10 cursor-pointer hover:text-gray-700' onClick={() => navigate("/About")}>About</li>
        <li  className='text-xl font-semibold px-10 cursor-pointer hover:text-gray-700' onClick={() => navigate("/login")}>Login</li>
        <li  className='text-xl font-semibold px-10 cursor-pointer hover:text-gray-700' onClick={() => navigate("/create-account")}>Signup</li>
    </ul>
   </div>

<div className='md:hidden mt-6 p-5'>

    <button onClick={toggleMenu}>

        {isOpen?<X/>:<Menu/> }

    </button>

</div>


</div>

{
    isOpen&& (
        <div className='md:hidden bg-lime-200 shadow-md'>
             <ul className='md:flex  space-y-3 pl-5 pb-5'>
        <li className='text-xl font-semibold px-10' >Home</li>
        <li  className='text-xl font-semibold px-10'>About</li>
        <li  className='text-xl font-semibold px-10'>Login</li>
        <li  className='text-xl font-semibold px-10'>Signup</li>
    </ul>

        </div>
    )
}


   
   
   
   
   
   
   
   
   
   
   </>
  )
}

export default Navbar