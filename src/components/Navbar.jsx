import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-around bg-violet-600 text-white p-3 text-center sticky top-0'>
      <div className="logo">
        <span className='cursor-pointer font-bold text-xl'>iTasks</span>
      </div>
      <ul className='flex gap-8'>
        <li className='cursor-pointer hover:font-bold transition-all '>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all '>Your tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar
