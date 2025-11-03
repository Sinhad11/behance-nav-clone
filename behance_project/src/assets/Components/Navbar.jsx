import React from 'react'

const Navbar = () => {
  return (
  
   <nav className="flex justify-between items-center py-4 border-b border-gray-200 mx-9">
      <div className="flex items-center space-x-4" >
        <h1 className="text-2xl font-bold text-gray-900">Behance</h1>
        <ul className="hidden md:flex space-x-6 text-gray-700 font-weight: 700">
          <li className="cursor-pointer hover:text-blue-600 font-weight: 700"><a href='' className="font-weight: 700">For You</a></li>
          <li className="cursor-pointer hover:text-blue-600 font-weight: 700"><a href='' className="font-weight: 700">Discover</a></li>
          <li className="cursor-pointer hover:text-blue-600 font-weight: 700"><a href='' className="font-weight: 700">Livestreams</a></li>
          <li className="cursor-pointer hover:text-blue-600 font-weight: 700"><a href='' className="font-weight: 700">Hire</a></li>
          <li className="cursor-pointer hover:text-blue-600 font-weight: 700"><a href='' className="font-weight: 700">Jobs</a></li>
        </ul>
      </div>

      <div className="flex items-center space-x-3 ">
        <button className=" text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 cursor-pointer hover:text-white hover:duration-1000ms">Log In</button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 cursor-pointer"> 
          Sign Up
        </button> 
        <span className='h-9 w-0.5 bg-[#E8E8E8]'></span>
        <button className='flex gap-1 font-bold border-2 px-3 py-1 rounded-full border-[#E8E8E8]'><a href='' className='flex'>
          <img src="../../../public/creative.svg" alt="Creative" />
          Free Trial </a>
        </button>
        <button className='flex gap-1 '><a href='' className='flex'>
          <img src="../../../public/adove.svg" alt="Adobe" /> </a>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
