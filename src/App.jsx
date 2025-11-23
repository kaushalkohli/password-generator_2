import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'


function App() {

  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)                                          // useRef to reference the password input field 
  const copyPassword = useCallback(() => {
    passwordRef.current.select();                                          // select the text in the input field
    document.execCommand("copy");                                         // copy the selected text to clipboard
    alert("password copied to clipboard!");

  }, [passwordRef]);


  const passwordGenerator = useCallback(() => {                             // useCallback to memoize the function

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+[]`~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 2);

      pass += str.charAt(char)
    }
    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  useEffect(() => {                                                          // to generate password on the initial render
    // passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <>
      <div className="flex justify-center min-h-screen">
        <div className="m-auto p-10 border rounded-lg shadow-lg text-yellow-600 bg-green-200">
          <h1 className='text-3xl font-bold mb-4 text-center'>Password Generator</h1>
          <button
            className='mb-4 p-2 w-full text-center text-xl font-mono text-white bg-blue-400 rounded cursor-pointer hover:bg-blue-600'
            onClick={passwordGenerator}
          >
            Generate Password
          </button>
          <div className='flex '>
            <input type="text"
              value={password}
              readOnly
              className="mb-4 p-2 w-full text-center text-xl font-mono bg-white border rounded"
              placeholder='password'
              ref={passwordRef}
            />
            <button
              onClick={copyPassword}
              className='mb-4 p-2 text-center text-xl font-mono text-white bg-red-400  rounded cursor-pointer hover:bg-red-600'
            >copy</button>
          </div>
          <div className='flex gap-2'>
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              onChange={(e) => { setLength(e.target.value) }}
              className='cursor-pointer'
            />
            <label>length : {length}</label>
          </div>
          <div className='flex items-center gap-2'>
            <label htmlFor="numberInput">Numbers : </label>
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id='numberInput'
              onChange={() => {
                setNumberAllowed((prev) => !prev);      // toggle the numberAllowed state  
              }}
            />
          </div>
          <div className='flex items-center gap-2'>
            <label htmlFor="numberInput">Characters : </label>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id='numberInput'
              onChange={() => {
                setCharAllowed((prev) => !prev);         // toggle the charAllowed state     option setCharAllowed(true); its permanent true
              }}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default App;
