import { useEffect, useState } from "react";

function App() {
  const [password, setPassword] = useState("Password");
  const [length, setLength] = useState(6);
  let [isNumAllowed, setIsNumAllowed] = useState(false);
  let [isCharAllowed, setIsCharAllowed] = useState(false);

  function generatePassword() {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass = "";
    if (isNumAllowed) {
      str += "1234567890";
    }
    if (isCharAllowed) {
      str += "~!@#$%^&*()_+";
    }

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }
  useEffect(generatePassword, [
    setPassword,
    length,
    isNumAllowed,
    isCharAllowed,
  ]);

  return (
    <>
      <div className="bg-gray-700 h-screen items-center flex flex-col">
        <div className="w-1/2 h-50 items-center rounded-2xl flex  flex-col p-2 bg-gray-500 mt-3">
          <div className=" w-full rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Password"
              value={password}
              readOnly
              className="bg-gradient-to-r from-red-200 to-blue-200 p-1 w-3/4 "
            />
            <button
              className="px-1 py-1 w-1/4 font-semibold text-white hover:scale-105 active:scale-95 active:rotate-2 transform transition-all duration-200 ease-in-out
              bg-gradient-to-r from-purple-500 to-blue-700"
            >
              Copy
            </button>
          </div>
          <div className="h-1/2 mt-4 w-full">
            <div className="flex gap-4 justify-center">
              <input
                type="range"
                defaultValue={6}
                min={6}
                max={50}
                onChange={(e) => {
                  setLength(e.target.value);
                }}
              />
              <p>Length : {length} </p>

              <input
                type="checkbox"
                onClick={() => {
                  setIsNumAllowed((prev) => !prev);
                }}
              />
              <p>Number </p>

              <input
                type="checkbox"
                onClick={() => {
                  setIsCharAllowed((prev) => !prev);
                }}
              />
              <p>Character </p>
            </div>
          </div>
          <div>Made with ❤️💕</div>
        </div>
      </div>
    </>
  );
}

export default App;


//copy functionality left 
