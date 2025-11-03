import React from 'react'

const SearchIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-400">
    <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.346l3.62 3.62a.75.75 0 11-1.06 1.06l-3.62-3.62A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
  </svg>
);

const SearchBar = () => {
  return (
  <div className="mt-6 mx-9  flex  ">
   <div className="w-full max-w-4xl mx-auto">
      <div className="relative flex items-center bg-gray-100 rounded-l-3xl shadow-md">
        
    
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          {SearchIcon}
        </div>
        
      
        <input
          type="text"
          placeholder={"Search the creative world at work"}
          className="
            w-full py-3 pr-4 pl-14  
            text-gray-700 placeholder-gray-500 
            bg-transparent border-none rounded-l-3xl 
            focus:outline-none font-bold
          "
        />
      </div>
    </div>
        <div className=' justify-end rounded-r-3xl border border-gray-300 shadow-sm'>
            <ul className="flex space-x-5  pt-3 pl-2 pr-2">
                <li><a href='' className='hover:bg-black rounded-full hover:text-white   px-2 py-2 '>Projects</a></li>
                <li><a href='' className='hover:bg-black rounded-full hover:text-white   px-2 py-2 '>Images</a></li>
                <li><a href='' className='hover:bg-black rounded-full hover:text-white   px-2 py-2 '>Prototypes</a></li>
                <li><a href='' className='hover:bg-black rounded-full hover:text-white   px-2 py-2 '>Streams</a></li>
                <li><a href='' className='hover:bg-black rounded-full hover:text-white   px-2 py-2 '>People</a></li>
                <li><a href='' className='hover:bg-black rounded-full hover:text-white   px-2 py-2 '>Moodboards</a></li>
            </ul>
        </div>
    </div>
  )
}

export default SearchBar

