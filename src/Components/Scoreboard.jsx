import React, { useContext, useEffect } from "react"
import pokeball from "../assets/pokeball.png"
import { PokeContext } from "../context/PokeContext"

const Scoreboard = () => {
 const {score , life} = useContext(PokeContext)

 useEffect(()=>{
     if (score === 100){
      setTimeout(() => {
          window.location.reload()
      },3000)
  
     }
      else if (life <= 0){
      window.alert("You are Loser.!!!!")
      window.location.reload()
    
     }

 },[score,life])


  return (
      
      <div className='flex items-center justify-between w-full'>
       <p>Score : {score}</p> 
    <div className='flex'>
       {
        life === 3 ? (<>   
          <img className='h-8'src={pokeball} alt="" />
        <img className='h-8'src={pokeball} alt="" />
        <img className='h-8'src={pokeball} alt="" />
       </>) : life === 2 ? ( <>   
          <img className='h-8'src={pokeball} alt="" />
          <img className='h-8'src={pokeball} alt="" />
          
       </>) :( <>   
          <img className='h-8'src={pokeball} alt="" />
   
          
       </>)

       
       }
    </div>
 
    </div>
  
      
   
  )
}

export default Scoreboard

