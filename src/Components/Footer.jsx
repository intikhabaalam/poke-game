import React from 'react'
import { FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-gray-900 text-white py-6'>
      <div className='max-w-7xl mx-auto px-4 text-center'>
        <div className='flex flex-col md:flex-row justify-between items-center'>
          <p className='text-gray-400 text-sm mb-2 md:mb-0'>
            © {currentYear} PokeGame. All rights reserved.
          </p>
          
          <p className='text-gray-400 text-sm flex items-center'>
            Made with <FaHeart className='text-red-500 mx-1' /> by Pokemon Fans
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer