import React, { useState, useMemo } from "react";



function Memo() {

  const [count, setCount] = useState(0);

  const [text, setText] = useState("");



  // Expensive calculation

  const expensiveCalculation = (num) => {

    console.log("Calculating...");

    return num * 2;

  };



  const result = useMemo(() => {

    return expensiveCalculation(count);

  }, [count]);



  return (

    <div>

      <h2>Count: {count}</h2>

      <h3>Result: {result}</h3>
      <h3>Text: {text}</h3>



      <button onClick={() => setCount(count + 1)}>

        Increment Count

      </button>



      <input

        type="text"

        value={text}

        onChange={(e) => setText(e.target.value)}

        placeholder="Type something"

      />

    </div>

  );

}



export default Memo;