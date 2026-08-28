import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../main";
import { useDispatch, useSelector } from "react-redux";
import { setOtherUsers, setUserData } from "../redux/userSlice";
import { setMessages } from "../redux/messageSlice";

const getMessage=()=>{
    let dispatch=useDispatch()
    let {userData,selectedUser}=useSelector(state=>state.user)
    useEffect(()=>{
        let cancelled = false
        const fetchMessages=async ()=>{
            if(!selectedUser?._id)return;
            try {
                let result=await axios.get(`${serverUrl}/api/message/get/${selectedUser._id}`,{withCredentials:true})
                if(!cancelled){ 
                dispatch(setMessages(result.data))
                }
            } catch (error) {
                if(!cancelled){ 
                console.log(error)
               }
            }
        }
        fetchMessages()
        return ()=>{cancelled =true}
    },[selectedUser,userData])
}

export default getMessage