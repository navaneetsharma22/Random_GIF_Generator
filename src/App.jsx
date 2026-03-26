import React from 'react'
import Random from './components/Random'
import Tag from './components/Tag'

function App() {

  return (
    <div className='w-full h-screen flex flex-col background overflow-x-hidden items-center py-8'>
    <h1 className='bg-white rounded-lg w-11/12 text-center mt-4
    px-10 py-3 text-4xl font-bold mx-auto shadow-md'>RANDOM GIFS</h1>
    <div className='flex flex-col items-center gap-y-8 mt-8'>
      <Random />
      <Tag/>
    </div>


   </div>

  )
}

export default App
