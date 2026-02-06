import React, { useState, useEffect } from "react";
// import "./DigitalClock.css"
function FUN() {
    const [time,setTime] = useState(new Date());
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setTime(new Date());
        },1000)

        return ()=>{
            clearInterval(intervalId)
        }
    },[]);
    function padZero(x){
        if (x >= 10) return x;
        else{
            return '0'+x;
        }
    }
    function formatTime(){
        let hours = time.getHours();
        const minutes = time.getMinutes();
        const seconds = time.getSeconds();
        const meridiem = hours >= 12 ? "PM":"AM";
        hours = hours % 12 || 12;

        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`

        
    }
  return(
    <>
        <h2>Tik Tik Tik</h2>
        <div className="clock-container">
            <span>{formatTime()}</span>
        <div className="clock">
        </div>
        </div>
    </>
    
  )
}

export default FUN;
