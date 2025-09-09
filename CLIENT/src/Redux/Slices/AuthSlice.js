import { asyncThunkCreator, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState={
    isloggedIn:localStorage.getItem('isloggedIn') || false,
    role:localStorage.getItem('role') || '',
    data:localStorage.getItem('data') != undefined ? JSON.parse(localStorage.getItem('data')) : {}
    // data:JSON.parse(localStorage.getItem('data')) || {}
}

export const createAccountdispatcher =  createAsyncThunk('/auth/signup' , async (data) => {
    try {
        const res=axiosInstance.post('/user/register',data)
        toast.promise(res,{
            loading:"Wait while account is setting up",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:"FAILED TO CREATE YOUR ACCOUNT"
        })
        return (await res).data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
}) 

export const loginDispatcher =  createAsyncThunk('/auth/login' , async (data) => {
    try {
        const res=axiosInstance.post('/user/login',data)
        toast.promise(res,{
            loading:"Wait while we are authenticating..",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:"FAILED TO AUTHENTICATE.."
        })
        return (await res).data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
}) 


export const logoutDispatcher =  createAsyncThunk('/auth/logout' , async () => {
    try {
        const res=axiosInstance.post('/user/logout')
        toast.promise(res,{
            loading:"Wait while we are logging you out..",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:"FAILED TO logout.."
        })
        return (await res).data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
}) 

export const updateProfileDispatcher =  createAsyncThunk('/user/profife/update' , async (data) => {
    try {
        const res=axiosInstance.put(`/user/update/${data[0]}`,data[1])
        toast.promise(res,{
            loading:"Wait while we are updating..",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:"FAILED TO update.."
        })
        return (await res).data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
}) 
export const getProfileDispatcher =  createAsyncThunk('/user/me' , async () => {
    try {
        const res=axiosInstance.get(`/user/me`)
      
        return (await res).data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
}) 
const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{},
    extraReducers: (builder) =>{
        builder
        .addCase(loginDispatcher.fulfilled, (state,action) => {
            localStorage.setItem('data',JSON.stringify(action?.payload?.user))
            localStorage.setItem("role",action?.payload?.user?.role)
            localStorage.setItem('isloggedIn',true)
            state.data=action?.payload?.user
            state.role=action?.payload?.user?.role
            state.isloggedIn=true
        })
        .addCase(logoutDispatcher.fulfilled,(state,action)=>{
            localStorage.clear();
            state.data={}
            state.role=""
            state.isloggedIn=false

        })
        .addCase(getProfileDispatcher.fulfilled,(state,action)=>{
            // if (action?.payload?.user) return
            localStorage.setItem('data',JSON.stringify(action?.payload?.user))
            localStorage.setItem("role",action?.payload?.user?.role)
            localStorage.setItem('isloggedIn',true)
            state.data=action?.payload?.user
            state.role=action?.payload?.user?.role
            state.isloggedIn=true
        })
    }
})

// export const {} = authSlice.actions
export default authSlice.reducer;