import React, { useState, useRef, useEffect } from "react";
import "./StopWatch.css";
function StopWatch() {
  const [run, setRun] = useState(false);
  const startTime = useRef(new Date());
  const [passedTime, setPassedTime] = useState(0);
  const intervalRef = useRef(null);
  useEffect(() => {
    if (run) {
      intervalRef.current = setInterval(() => {
        setPassedTime(new Date() - startTime.current);
      }, 10)
    // returning the clear function is very very important
      return()=>{
        clearInterval(intervalRef.current)
      }
    }

    return (
        intervalRef.current = clearInterval()
    )
  }, [run]);
  function pad(x) {
    if (x >= 10) return x;
    return "0" + x;
  }
  function formatTime() {
    let hr = Math.floor(passedTime / (1000 * 60 * 60));
    let mn = Math.floor((passedTime / (1000 * 60)) % 60);
    let sec = Math.floor((passedTime / 1000) % 60);
    let ml = Math.floor((passedTime % 1000) / 10);

    return `${pad(hr)}:${pad(mn)}:${pad(sec)}:${pad(ml)}`;
  }
  function start() {
    setRun(true);
    startTime.current = new Date() - passedTime;

    /*
    st = 1s
    passed = 5s stop
    . . . .
    now = 14s start
    st = 14-5 = 9s

    passed = 15-9 = 6

    st.....passed........now

    gap = now - passed

    passed = now-gap


    */
  }
  function stop() {
    setRun(false);
  }
  function reset() {
    setPassedTime(0);
    setRun(false);
  }

  return (
    <div className="stopWatch">
      <div className="display">{formatTime()}</div>
      <div className="controls">
        <button onClick={start} className="start">
          Start
        </button>
        <button onClick={stop} className="stop">
          Stop
        </button>
        <button onClick={reset} className="reset">
          Reset
        </button>
      </div>
    </div>
  );
}

export default StopWatch;
