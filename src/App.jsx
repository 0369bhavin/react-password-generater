import { useState, useCallback,useEffect,useRef } from "react";
function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += "@#$&";

    for (let i = 0; i < length; i++) {
      let index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, numberAllowed, characterAllowed]);
 useEffect(()=>{
 passwordGenerator()
 },[length, numberAllowed, characterAllowed,passwordGenerator])

const copyToClipboard = () => {
    passwordRef.current.select();
    window.navigator.clipboard.writeText(password);
  };

  return (
    <div className="w-full max-w-md mx-auto mt-10 bg-gray-700 text-white p-6 rounded-xl shadow-lg">
      <h1 className="text-center text-2xl font-bold mb-4">Password Generator</h1>

      {/* Password Box */}
      <div className="flex items-center bg-gray-900 rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-3 bg-transparent"
          placeholder="Password"
            ref={passwordRef} 
          readOnly
        />
        <button
          onClick={() => copyToClipboard()}
          className="bg-blue-600 px-4 py-2 hover:bg-blue-700"
        >
          Copy
        </button>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        {/* Length Slider */}
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={8}
            max={20}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label className="text-lg">Length: {length}</label>
        </div>

        {/* Number Checkbox */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label>Add Numbers</label>
        </div>

        {/* Character Checkbox */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={characterAllowed}
            onChange={() => setCharacterAllowed((prev) => !prev)}
          />
          <label>Add Special Characters</label>
        </div>

       
      </div>
    </div>
  );
}

export default App;
