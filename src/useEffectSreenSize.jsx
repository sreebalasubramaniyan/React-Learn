import React, { useState, useEffect } from "react";
function Resize() {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);
  var count = 0;
  useEffect(() => {
    window.addEventListener("resize", () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
      count += 1;
      console.log(count);
    });
  }, []);

  useEffect(() => {
    window.title = `${width} X ${height}`;
  }, [width, height]);

  return (
    <>
      <p>Window Width: {width}</p>
      <p>Window Height: {height}</p>
    </>
  );
}

export default Resize;
