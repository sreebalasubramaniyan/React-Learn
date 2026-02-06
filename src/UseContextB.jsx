import React,{useState,useEffect,useContext} from 'react';
import Use_ContextC
 from './UseContextC';
function Use_ContextB(){
    return(
        <>
        <div className="box">
            <h1>ComponentB</h1>
            <h2>Have a gooday!</h2>
            <Use_ContextC />
        </div>
        </>
    )
}

export default Use_ContextB;