import {createContext, useReducer } from "react";
import PokeReducer from "./PokeReducer";

export const PokeContext = createContext()

export const PokeProvider =({children}) =>{


const initialState = {

    score :90,
     life : 3,
     pokemon : null,
     visibility : false 
}

const [state, dispatch] = useReducer(PokeReducer,initialState)



    return(

       <PokeContext.Provider value = {{...state,dispatch}}>
       {children}
      
       </PokeContext.Provider>
    )



}
