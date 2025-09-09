import React from 'react'
import Navbar from './Components/Navbar'

import PokeCard from './Components/PokeCard'

const App = () => {
  return (


   
    <>
       <Navbar/>
  
   <div className=' p-16'>
    <h1 className='mb-4 text-2xl font-bold text-center'>Guess The Pokemon</h1>
     
    <PokeCard/>
</div>

       

  

    </>
  )
}

export default App
