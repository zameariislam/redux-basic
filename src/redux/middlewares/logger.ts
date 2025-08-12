

export const logger=(store)=>(next)=>(action)=>{

    console.log( 'previousState', store.getState())
    



const result= next(action)

   console.log( 'nextState', store.getState())


return result


}