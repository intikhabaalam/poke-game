// import React, { useContext } from 'react'
import Scoreboard from './Scoreboard'
import { PokeContext } from '../context/PokeContext'
import { useContext, useEffect, useState } from 'react'
import { fetchPokemon } from '../context/PokeService'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

const PokeCard = () => {
  const { pokemon,dispatch,visibility,score,life} = useContext(PokeContext)


  const [answer,setAnswer] = useState("")
   const { width, height } = useWindowSize()
 
 const checkAnswer = (e) => {
  e.preventDefault()
  if(answer === pokemon.name){

  dispatch({
    type: "INCREASE_SCORE"
  })
  getPokemon()
   }else{
     dispatch({
    type: "DECREASE_SCORE"})
    
    getPokemon()
 }

 setAnswer('')
} 


const getPokemon = async() => {
     dispatch({type : "CHANGE_VISIBILITY"})
     setTimeout(() =>{
      dispatch({type : "CHANGE_VISIBILITY"})
     },1000)

     

      const data = await fetchPokemon()

     dispatch({
      type : "GET_POKEMON",
      payload : {name: data.name, imageURL: data.sprites.other.dream_world.front_default}

     })
}

useEffect(()=>{
 getPokemon()
},[])


if(score ===100){
  return <>
    <Confetti
      width={width}
      height={height}/>

      <h1 className='text-center my-4 text-3xl font-bold'>You Are Winner</h1>
      <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/07ba2f00-7724-405c-b082-d795efc00d81/d5ubqtp-17d0e378-e664-4113-866f-c843aa170995.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzA3YmEyZjAwLTc3MjQtNDA1Yy1iMDgyLWQ3OTVlZmMwMGQ4MVwvZDV1YnF0cC0xN2QwZTM3OC1lNjY0LTQxMTMtODY2Zi1jODQzYWExNzA5OTUuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.2ROnyHwt7AM7vCX5gp4IU5BE1X_eMpBA1JV9WXlyGNo" className='h-50 block mx-auto' alt="" />
      
      <button onClick={()=> window.location.reload()} className='bg-green-400 w-full py-2 px-4 rounded-md text-white font-bold hover:bg-green-600 cursor-pointer'>Play Again</button>
      </>
}
if (life <= 0) {
  return <>
    <h1 className='text-center my-4 text-3xl font-bold text-red-600'>
      You Are Loser 💀
    </h1>

    <img 
      src="https://media.tenor.com/9e2txG4gQzQAAAAC/game-over.gif"
      className='h-50 block mx-auto'
      alt="Loser"
    />

    <button
      onClick={() => window.location.reload()}
      className='bg-red-400 w-full py-2 px-4 rounded-md text-white font-bold hover:bg-red-600 cursor-pointer'>
      Try Again
    </button>
  </>
}





if(!pokemon){
  return(
     <h1 className="text-center text-gray-400 text-2xl font-bold">LODING....</h1>

  )
    
  
}


  return (
    <div className='p-10'>
      <div className='border border-gray-200 p-4 flex rounded-md items-center justify-center flex-col space-y-10'>
        <img src={pokemon.imageURL} className={!visibility ?'h-50 brightness-0' :'h-50'} alt={pokemon.name} />
        <Scoreboard />
        <form className='w-full' onSubmit= {checkAnswer}>
          <input value={answer} onChange={e => setAnswer(e.target.value)}
            type="text"
            className='border rounded md-9 w-full h-10  px-7'
            placeholder='Enter poke name...'
          />
          <button
            type="submit"
            className='bg-green-400 border border-gray-400 w-full my-3 rounded-md hover:bg-green-600 cursor-pointer'
          >
            Submite Answer
          </button>
        </form>
      </div>
    </div>
  )
}

export default PokeCard

