import { useState, useMemo, useCallback, useEffect } from "react";
import React from "react";

function UseMemoDemonstration() {
  const [input, setInput] = useState("");
  const [value, setvalue] = useState(0);
//   let square = 0;
//   console.log("render");
//   square = value * value;
//   console.log(square);

  let square=useMemo(()=>{
      console.log("render")
      return value*value
  },[value])

  return (
    <>
      <form>
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setvalue(e.target.value);
          }}
          className="border-2"
        />
        <br />
        <br />
        <h1>{square}</h1>
        <br />
        hello :{" "}
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
          className="border-2"
        />
      </form>
    </>
  );
}

export default UseMemoDemonstration;
