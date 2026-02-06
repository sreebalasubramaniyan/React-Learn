import React,{useState,useEffect,useContext,createContext} from 'react';
import './UseContextA.css'
import Use_ContextB from './UseContextB';
export const MyContext = createContext();
function Use_ContextA(){
    const [user,setUser] = useState("Sree");
    return(
        <>
        <div className="box">
            <h1>ComponentA</h1>
            <h2>Hello {user}</h2>
            <MyContext.Provider value={user}>
                <Use_ContextB user={user}/>
            </MyContext.Provider>
        </div>
        </>
    )
}

export default Use_ContextA;