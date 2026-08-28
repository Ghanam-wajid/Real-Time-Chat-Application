import React from 'react'
import dp from "../assets/Dp.jpg"
import { useEffect } from 'react'
import { useRef } from 'react'
import { useSelector } from 'react-redux'

function ReceiverMessage({image,message}) {
  let scroll=useRef()
  let {selectedUser}=useSelector(state=>state.user)
  useEffect(()=>{
   scroll.current.scrollIntoView({behavior:"smooth"})
  },[message,image])

  const handleImageScroll=()=>{
    scroll.current.scrollIntoView({behavior:"smooth"})
  }
  return (
     <div className='flex items-start gap-[10px]'>
       <div className='w-[40px] h-[40px] rounded-full bg-white overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg'>
      <img src={selectedUser.image || dp} alt="" className='h-full w-full object-cover'/>
      </div>
          <div ref={scroll} className='w-fit max-[500px] px-[20px] py-[10px] bg-[rgb(23,151,194)] text-white text-[19px] rounded-tl-none rounded-2xl relative left-0 shadow-gray-400 shadow-lg gap-[10px] flex flex-col'>
          {image &&  <img src={image} alt="" className='w-[150px] h-[150px] object-cover
          rounded-lg' onLoad={handleImageScroll}/>}
          {message && <span>{message}</span>}
        </div>
       
        </div>
  )
}

export default ReceiverMessage