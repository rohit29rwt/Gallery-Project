import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [index, setIndex] = useState(1)

  const [userData, setUserData] = useState([])

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

let printUserData = <h3 className='text-gray-600 text-2xl absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2'> Loading... </h3>

if(userData.length > 0){
  printUserData = userData.map(function(elem, idx){
    return <div key={idx}>
     <a  href={elem.url} target='_blank'>
        <div className='h-40 w-44 overflow-hidden rounded-xl bg-white'>
        <img className='h-full w-full object-cover' src= {elem.download_url} />
        </div>
        <h4 className='font-bold text-lg'>{elem.author}</h4>
      </a>
    </div>
  })
}

  return (
    <div className='overflow-auto bg-black text-white h-screen p-4'>
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-6'>
        <button onClick={()=>{
          if(index > 1){
            setIndex(index-1)
            setUserData([])
          }
        }}
        className='bg-green-700 text-white rounded px-4 py-2 font-semibold active:scale-95'>PREV</button>
        <h4>PAGE {index}</h4>
        <button onClick={()=>{
          setIndex(index+1)
          setUserData([])
        }}
        className='bg-green-700 text-white rounded px-4 py-2 font-semibold active:scale-95'>NEXT</button>
      </div>
    </div>
  )
}

export default App
