import React,{useState,useEffect,useContext} from 'react';
import {MyContext} from './UseContextA.jsx';
function Use_ContextC(){
    const user = useContext(MyContext);
    return(
         <>
        <div className="box">
            <h1>ComponentC</h1>
            <h2>Byee {user}</h2>
        </div>
        </>
    )
}

export default Use_ContextC;