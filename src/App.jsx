import { useCallback, useEffect, useRef, useState } from "react"


function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false)
  const [Password, setPassword] = useState("")

  const passwordGenerator = useCallback( ()=>{
    let pass=""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "@#$_-!%"
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
      
    }

    setPassword(pass)
  }
   ,[length, numberAllowed, charAllowed, setPassword])

  //copy to clipbord logic
  
  const copyPassworToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(Password)
  },[Password])

  useEffect(()=> {
    passwordGenerator()
  },[length, numberAllowed, charAllowed, passwordGenerator])

  //useRef hook
  const passwordRef = useRef(null)
  
  return (
    <>
     <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-3 py-8 my-9 text-orange-700 bg-gray-400
     ">
      <h1 className="text-white text-center my-5 text-3xl">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4
        ">
          <input
           type="text"
           value={Password}
           className="outline-none w-full py-1 px-3 bg-gray-300"
           placeholder="password"
           readOnly
           ref={passwordRef}
           />
          <button 
          onClick={copyPassworToClipboard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 "
          > copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input 
            type="range" 
            value={length}
            min={8}
            max={20}
            className="cursor-pointer "
            onChange={(e)=>{setlength(e.target.value)}}
           />
           <label htmlFor="">Length :{length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox"
            defaultChecked ={numberAllowed}
            id="numberInput"
            onChange={()=>{
             setnumberAllowed((prev)=> !prev)
            }}
            />
            <label htmlFor="numberInput">Number</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input 
            type="checkbox"
            defaultChecked ={charAllowed}
            id="charInput"
            onChange={()=>{
              setcharAllowed((prev)=> !prev)
            }}
            />
            <label htmlFor="charInput">Charcter symbol</label>

          </div>
        </div>
     </div>

    </>
  )
}

export default App