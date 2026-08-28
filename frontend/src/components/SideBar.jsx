import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import dp from "../assets/Dp.jpg"
import { IoIosSearch } from "react-icons/io";
import { useState } from 'react';
import { RxCross2 } from "react-icons/rx";
import { BiLogOutCircle } from "react-icons/bi";
import axios from 'axios';
import { serverUrl } from '../main';
import { setOtherUsers, setSearchData, setSelectedUser, setUserData } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
function SideBar() {
  let {userData,otherUsers,selectedUser,onlineUsers,searchData}=useSelector(state=>state.user)
  let [search,setSearch]=useState(false)
  let [input,setInput]=useState("")
  let dispatch=useDispatch()
  let navigate=useNavigate()

  const handleLogout=async ()=>{
    try {
      let result = await axios.get(`${serverUrl}/api/auth/logout`,{withCredentials:true})
      dispatch(setUserData(null))
      dispatch(setOtherUsers(null))
      navigate("/login")
    } catch (error) {
      console.log(error)
    }
  }

    const handlesearch=async ()=>{
    try {
      let result = await axios.get(`${serverUrl}/api/user/search?query=${input}`,{withCredentials:true})
     dispatch(setSearchData(result.data))
    console.log(result)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    if(input){
      handlesearch()
    }

  },[input])
return (
    <div className={`lg:w-[30%] w-full h-full overflow-hidden lg:block bg-slate-200 relative flex flex-col ${!selectedUser?"block":"hidden"}`}>
       <div className='w-[40px] h-[40px] mt-[10px]  rounded-full overflow-hidden flex justify-center items-center  bg-[#20c7ff] shadow-gray-500 shadow-lg cursor-pointer absolute bottom-[20px] left-[10px] z-[50]' onClick={handleLogout}>
   <BiLogOutCircle  className='w-[25] h-[25px]'/>
  </div>
  {input.length>0 && <div className='flex w-full h-[500px] overflow-y-auto items-center pt-[20px] flex-col gap=[10px] z-[150] absolute top-[250px] bg-white'>
  {searchData?.map((user)=>(
      <div key={user._id} className='w-[95%] h-[70px] flex items-center  gap-[20px] hover:bg-[#20b8ff] border-b-2 border-gray-500 cursor-pointer' onClick={()=>{
      dispatch(setSelectedUser(user));
      setInput("")
      setSearch(false)
      }
      }>
   <div className='relative rounded-full flex justify-center bg-white items-center'>
  <div className='w-[60px] h-[60px] rounded-full  overflow-hidden flex justify-center items-center'>
    <img src={user.image || dp} alt="" className='h-full w-full object-cover'/>
  </div>
  {onlineUsers?.includes(user._id) &&
  <span className='w-[12px] h-[12px] rounded-full absolute bottom-[6px] right-[-1px] bg-[#37fc1d] shadow-gray-500 shadow-md'></span>}
  </div>
  <h1 className='text-gray-800 font-semibold text-[20px]'>{user.name || user.userName}</h1>
  </div>
 ))}
    </div>}
 
    <div className='w-full min-h-[300px] flex-shrink-0 bg-[#20c7ff] rounded-b-[30%] shadow-gray-400 shadow-lg flex flex-col justify-center px-[20px]'>
    <h1 className='font-bold text-white text-[30px]'>LinkUP Chat</h1>
    <div className='w-full flex justify-between items-center'>
    <h1 className='text-gray-800 font-bold text-[25px]'>hii , {userData.name || "user"}</h1>
   <div className='w-[60px] h-[60px] rounded-full bg-white cursor-pointer overflow-hidden flex justify-center items-center shadow-gray-500 shadow-lg' onClick={()=>navigate("/profile")}>
    <img src={userData.image || dp} alt="" className='h-full w-full object-cover'/>
  </div>
</div>
<div className='w-full flex items-center gap-[20px] overflow-y-auto py-[10px] flex-shrink-0'>
  {!search &&  <div className='w-[60px] h-[60px] mt-[10px]  rounded-full overflow-hidden flex justify-center items-center bg-white shadow-gray-500 shadow-sm cursor-pointer' onClick={()=>setSearch(true)}>
   <IoIosSearch className='w-[25] h-[25px]'/>
  </div>}
  {search && 
  <form  className ='w-full h-[60px] bg-white shadow-gray-500 shadow-lg flex items-center gap-[10px] mt-[10px] rounded-full overflow-hidden px-[20px] relative'>
    <IoIosSearch className='w-[25] h-[25px]'/>
    <input type="text" placeholder='search users...' className='w-full h-full p-[10px] text-[17px] outline-none border-0 'onChange={(e)=>setInput(e.target.value)} value={input}/>
 <RxCross2  className='w-[25px] h-[25px] cursor-pointer' onClick={()=>setSearch(false)}/>
  </form>
    }
</div>
    </div>

    <div className='w-full flex-1 min-h-0 overflow-y-auto flex flex-col gap-[20px] items-center mt-[20px]'>
  {otherUsers?.map((user)=>(
    <div key={user._id} className='w-[95%] h-[60px] flex justify-start items-center gap-[20px] bg-white shadow-gray-500 shadow-lg rounded-full hover:bg-[#20b8ff] cursor-pointer' onClick={()=>dispatch(setSelectedUser(user))}>
   <div className='relative rounded-full shadow-gray-500 shadow-lg flex justify-center items-center mt-[10px]'>
  <div className='w-[60px] h-[60px] rounded-full bg-white overflow-hidden flex justify-center items-center'>
    <img src={user.image || dp} alt="" className='h-full w-full object-cover'/>
  </div>
  {onlineUsers?.includes(user._id) &&
  <span className='w-[12px] h-[12px] rounded-full absolute bottom-[6px] right-[-1px] bg-[#37fc1d] shadow-gray-500 shadow-md'></span>}
  </div>
  <h1 className='text-gray-800 font-semibold text-[20px]'>{user.name || user.userName}</h1>
  </div>
))}
    </div>
   </div>
  )
}

export default SideBar