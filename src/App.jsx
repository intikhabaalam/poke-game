import React from 'react'
import Navbar from './Components/Navbar'
import PokeCard from './Components/PokeCard'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-2">
            Guess The Pokemon
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Test your Pokemon knowledge!
          </p>
          
          <PokeCard />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App