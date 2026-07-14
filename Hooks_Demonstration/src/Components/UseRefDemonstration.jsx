import { useState, useRef } from "react";
import React from "react";

function UseRefDemonstration() {
  const [count, setcount] = useState(0);
  const initialvalue = useRef(0);
  function handleclick() {
    initialvalue.current++;
    if (initialvalue.current % 3 == 0) {
      setcount(initialvalue.current);
    }
  }
  return (
    <>
      <h1>{initialvalue.current}</h1>
      <p>count updates for every 3 clicks</p>
      <br />
      <button onClick={handleclick} className="border-2 p-2">
        click me
      </button>
    </>
  );
}

export default UseRefDemonstration;
