import React, {useState,useEffect,useRef} from 'react';

function UseRef(){
    const ref = useRef(0);
    useEffect(()=>{
        console.log("Hi");   
    });
    const ref2 = useRef(null);
    useEffect(()=>{
        console.log(ref2);
    },[])
    function handleClick(){
        ref.current++;
        console.log(ref);
        ref2.innerText = "son of a bitch";
        console.log(ref2)
    }
    return(<>
    <input ref={ref2}></input>
    <button onClick={handleClick}>What the Fuck</button>
    </>)
}
export default UseRef;