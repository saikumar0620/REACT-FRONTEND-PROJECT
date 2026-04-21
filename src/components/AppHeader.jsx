import React from 'react'
import { Link } from 'react-router'


const AppHeader = () => {
  return (
    <header className='flex items-center justify-between p-4 bg-gray-800 text-white'>
      <div className='text-white text-2xl font-bold'>react-project</div>
      <nav>
        <ul className='flex gap-4'>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/add-listing">Add Listing</Link></li>
          <li><Link to="/register"> My-Profile</Link></li>
        </ul>
      </nav>
    </header>
  )
}

  export default AppHeader;