import { useState } from 'react'

import './App.css'
import Memo from './Memo'
import Callback from './Callback'
import { UserContext } from "./UserContext";
import Child1 from './Child1';

function App() {
  const [count, setCount] = useState(0)
   const user = "Anubhav";

  return (
    
    <>
    <h1>useMemo Hooks </h1>
    <Memo/>
    <h1>useCallback Hooks</h1>
    <Callback/>

      <UserContext.Provider value={user}>
      <Child1 />
      </UserContext.Provider>
    </>
  )
}

export default App
