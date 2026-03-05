import React, { useContext, useEffect, useState } from 'react'
import Scoreboard from './Scoreboard'
import { PokeContext } from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'
import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'

const PokeCard = () => {
  const { pokemon, dispatch, visibility, score, life } = useContext(PokeContext)
  const [answer, setAnswer] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })
  const { width, height } = useWindowSize()

  const checkAnswer = (e) => {
    e.preventDefault()
    
    if (!answer.trim()) {
      setMessage({ text: 'Please enter a Pokemon name!', type: 'error' })
      return
    }

    // Case-insensitive comparison
    if (answer.toLowerCase().trim() === pokemon.name.toLowerCase()) {
      dispatch({ type: "INCREASE_SCORE" })
      setMessage({ text: 'Correct! 🎉', type: 'success' })
    } else {
      dispatch({ type: "DECREASE_SCORE" })
      setMessage({ text: `Wrong! It was ${pokemon.name}`, type: 'error' })
    }

    getPokemon()
    setAnswer('')
    
    // Clear message after 2 seconds
    setTimeout(() => setMessage({ text: '', type: '' }), 2000)
  }

  const getPokemon = async () => {
    setIsLoading(true)
    dispatch({ type: "CHANGE_VISIBILITY" })
    
    setTimeout(() => {
      dispatch({ type: "CHANGE_VISIBILITY" })
    }, 1000)

    try {
      const data = await fetchPokemon()
      dispatch({
        type: "GET_POKEMON",
        payload: {
          name: data.name,
          imageURL: data.sprites.other.dream_world.front_default || data.sprites.front_default
        }
      })
    } catch (error) {
      console.error("Failed to fetch Pokemon:", error)
      setMessage({ text: 'Failed to load Pokemon!', type: 'error' })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getPokemon()
  }, [])

  // Winner screen
  if (score === 100) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8">
        <Confetti width={width} height={height} />
        <div className="text-center">
          <h1 className='text-4xl font-bold text-green-600 mb-4 animate-bounce'>
            🎉 You Are Winner! 🎉
          </h1>
          <img 
            src="https://media.tenor.com/0UFwUGP-ll0AAAAi/pikachu-pokemon.gif" 
            className='h-48 mx-auto my-6 rounded-lg'
            alt="Winner Pikachu"
          />
          <p className='text-xl text-gray-700 mb-6'>Congratulations! You're a Pokemon Master!</p>
          <button 
            onClick={() => window.location.reload()} 
            className='bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 w-full md:w-auto'
          >
            Play Again
          </button>
        </div>
      </div>
    )
  }

  // Game over screen
  if (life <= 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center">
          <h1 className='text-4xl font-bold text-red-600 mb-4'>
            😢 Game Over!
          </h1>
          <img 
            src="https://media.tenor.com/9e2txG4gQzQAAAAC/game-over.gif"
            className='h-48 mx-auto my-6 rounded-lg'
            alt="Game Over"
          />
          <p className='text-xl text-gray-700 mb-2'>Better luck next time!</p>
          <p className='text-lg text-gray-600 mb-6'>Final Score: {score}</p>
          <button
            onClick={() => window.location.reload()}
            className='bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 w-full md:w-auto'
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  // Loading state
  if (!pokemon || isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">⚡</span>
            </div>
          </div>
          <h2 className="text-gray-600 text-xl font-semibold">Loading Pokemon...</h2>
          <p className="text-gray-400 text-sm mt-2">Catching them all!</p>
        </div>
      </div>
    )
  }

  // Main game screen
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <div className="flex flex-col items-center space-y-6">
        
        {/* Pokemon Image Section */}
        <div className="relative w-full flex justify-center">
          <div className={`bg-gradient-to-b from-gray-100 to-gray-50 rounded-2xl p-8 transition-all duration-500 ${!visibility ? 'opacity-90' : 'opacity-100'}`}>
            <img 
              src={pokemon.imageURL} 
              className={`h-48 md:h-64 transition-all duration-500 ${!visibility ? 'brightness-0 filter' : 'brightness-100'}`} 
              alt={pokemon.name} 
            />
          </div>
          
          {/* Hint overlay */}
          {!visibility && (
            <div className="absolute bottom-0 left-0 right-0 text-center">
              <span className="inline-block bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                🤔 Who's that Pokemon?
              </span>
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <div className="w-full">
          <Scoreboard />
        </div>

        {/* Message Display */}
        {message.text && (
          <div className={`w-full p-4 rounded-lg text-center font-semibold transform transition-all duration-300 ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-700 border-l-4 border-green-500' 
              : 'bg-red-100 text-red-700 border-l-4 border-red-500'
          }`}>
            {message.text}
          </div>
        )}

        {/* Answer Form */}
        <form onSubmit={checkAnswer} className='w-full space-y-4'>
          <div className="relative">
            <input 
              value={answer} 
              onChange={e => setAnswer(e.target.value)}
              type="text"
              className='w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-lg'
              placeholder={visibility ? 'Enter Pokemon name...' : 'Type your guess while image is hidden...'}
              // Remove the disabled prop - users should always be able to type
              autoFocus
            />
            {!visibility && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <span className="text-gray-400 text-sm animate-pulse">⏳ Revealing soon...</span>
              </div>
            )}
          </div>
          
          <button
            type="submit"
            // Always enable the button, but add visual feedback
            className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-all transform hover:scale-[1.02] ${
              visibility 
                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 cursor-pointer shadow-lg' 
                : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 cursor-pointer shadow-lg'
            }`}
          >
            {visibility ? 'Submit Answer' : 'Submit Guess (Image hidden)'}
          </button>
        </form>

        {/* Hint Section */}
        <div className="w-full bg-blue-50 rounded-lg p-4">
          <p className="text-gray-700 text-center">
            <span className="font-semibold">💡 Hint:</span> The name is{' '}
            <span className="text-blue-600 font-bold">{pokemon.name.length}</span> letters long
          </p>
          {!visibility && (
            <p className="text-center text-sm text-purple-600 mt-2">
              ⚡ Quick! Type your guess before the image appears!
            </p>
          )}
        </div>

        {/* Quick Tips */}
        <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-500">
          <span className="px-3 py-1 bg-gray-100 rounded-full">✨ Score +10 for correct</span>
          <span className="px-3 py-1 bg-gray-100 rounded-full">💔 Wrong answer = -1 life</span>
        </div>
      </div>
    </div>
  )
}

export default PokeCard