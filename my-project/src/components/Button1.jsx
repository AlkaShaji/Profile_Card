import { useState } from "react";

function Button1() {
  const [count, setCount] = useState(0);

  return (
    <div className="h-screen flex items-center justify-center bg-black">
      
      <div className="border border-gray-500 rounded-xl p-10 text-center shadow-lg">
        
        <h1 className="text-4xl font-bold text-white mb-6">
          Counter
        </h1>

        {/* Count Display */}
        <p className="text-3xl text-white mb-6">
          {count}
        </p>

        {/* Buttons */}
        <div className="flex gap-6 justify-center">
          
          {/* Increment */}
          <button
            onClick={() => setCount(count + 1)}
            className="bg-indigo-600 px-6 py-2 rounded-lg text-white hover:bg-indigo-700 transition"
          >
            Increment
          </button>

          {/* Decrement */}
          <button
            onClick={() => setCount(count - 1)}
            className="bg-indigo-600 px-6 py-2 rounded-lg text-white hover:bg-indigo-700 transition"
          >
            Decrement
          </button>

        </div>
      </div>
    </div>
  );
}

export default Button1