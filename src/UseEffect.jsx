import React, { useEffect, useState } from "react";

function Use_Effect() {
  const [count, setCount] = useState(0);
  // 1) every time re render
  // useEffect(()=>{
  //     document.title=`Count: ${count}`;
  // })

  // 2) only for first time(mount)
  // useEffect(()=>{
  //     document.title="MyTitle";
  // },[])

  // 3) do this code when this value updates
  useEffect(()=>{
    document.title=`Hello world ${count}`;
  },[count])
  function add(){
      setCount(c=>c+1);
  }

  return (
    <>
      <p>Count: {count}</p>
      <button
        style={{ width: 100, height: 50, fontSize: 30, cursor: "pointer" }}
        onClick={add}
      >
        Add
      </button>
    </>
  );
}

export default Use_Effect;
