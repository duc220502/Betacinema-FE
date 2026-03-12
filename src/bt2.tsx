import { useReducer } from "react";


const initial  = 0;

const INCREMENT_ACTION  = "incre";
const DECREMENT_ACTION = "decre";
const RESET_ACTION = "reset";

const reducer = (state : number = 0 , action : string) =>{
    switch(action){
        case INCREMENT_ACTION :
            return state +1;

        case DECREMENT_ACTION :
            return state -1;

        case RESET_ACTION:
            return 0;
        

    }
}

function BT2(){

    const[state , dispatch] = useReducer(reducer , initial);

    return (
        <>
            <h1>{state}</h1>
            <button onClick={()=>{dispatch(INCREMENT_ACTION)}}>INCRE</button>
            <button onClick={()=>{dispatch(DECREMENT_ACTION)}}>Decre</button>        
            <button onClick={()=>{dispatch(RESET_ACTION)}}>Reset</button>        

        </>
    )

}

export default BT2;