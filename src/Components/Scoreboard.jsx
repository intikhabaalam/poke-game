import React, { useContext } from "react"
import pokeball from "../assets/pokeball.png"
import { PokeContext } from "../context/PokeContext"

const Scoreboard = () => {
  const { score, life } = useContext(PokeContext)

  return (
    <div className='flex items-center justify-between w-full bg-white/10 backdrop-blur-md rounded-xl p-4 text-white'>
      {/* Score */}
      <div className='flex items-center gap-2'>
        <span className='text-lg font-semibold'>🏆</span>
        <span className='text-2xl font-bold text-yellow-400'>{score}</span>
      </div>

      {/* Lives */}
      <div className='flex items-center gap-2'>
        <span className='text-lg font-semibold'>❤️</span>
        <div className='flex gap-1'>
          {[...Array(3)].map((_, index) => (
            <img
              key={index}
              src={pokeball}
              alt="Pokeball"
              className={`h-6 w-6 md:h-8 md:w-8 transition-all duration-300 ${
                index < life 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-30 scale-75 grayscale'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Progress ring (alternative) */}
      <div className='hidden md:flex items-center gap-2'>
        <div className='relative w-10 h-10'>
          <svg className="w-10 h-10 transform -rotate-90">
            <circle
              cx="20"
              cy="20"
              r="16"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-gray-700"
            />
            <circle
              cx="20"
              cy="20"
              r="16"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={`${2 * Math.PI * 16}`}
              strokeDashoffset={`${2 * Math.PI * 16 * (1 - score / 100)}`}
              className="text-green-500 transition-all duration-500"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">
            {score}%
          </span>
        </div>
      </div>
    </div>
  )
}

export default Scoreboard