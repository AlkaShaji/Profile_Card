import React,{useState} from 'react'

function Buttonintro() {
    const[count, secCount] = useState(0)
  return (
    <div className='min-h-screen bg-gray-300 flex flex-col items-center justify-center gap-4'>
      <div className='font-bold text-2xl text-gray-600'> 
        count: {count}
      </div>
      <button 
      onClick={() => setCount(prev => prev+1)}
      className='px-6 py-3 bg-green-500 text-white rounded-2xl shadow hover:bg-green-700 cursor-pointer '>
        Click me
      </button>
    </div>
  )
}

export default Buttonintro
