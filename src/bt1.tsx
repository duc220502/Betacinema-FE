import { useState , useEffect } from 'react'


function BT1(){
    const [count , setCount] = useState(0);
    const handleClick = ()=>{
        setCount(count+1)

        console.log("inhandle"+count);
    }
      console.log("render");

    useEffect(()=>{console.log("effect"+count)},[count])
    return (
        <>
            <h1>{count}</h1>
            <button onClick={handleClick}>COUNT</button>
        </>
    )

}

export default BT1;