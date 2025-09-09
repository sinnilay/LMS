import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axiosInstance from "../../Helpers/axiosInstance"
import toast from "react-hot-toast"
import { Form } from "react-router-dom"

const initialState={
    lectures:[]
}

export const getCaurseLectures = createAsyncThunk('/caurse/lecture/get',async (cid)=>{
        try {
            const res = axiosInstance.get(`/courses/${cid}`)
            toast.promise(res,{
                loading:"Fetching pls wait...",
                success:'Lectures Fetched sucessfully',
                error:"Failed to load the lectures"
            });
            return (await res).data;
        } catch (error) {
            toast.error(error?.response?.dada?.message)
        }
})

export const addCaurseLecture = createAsyncThunk('/caurse/lecture/add',async (data)=>{
        try {
            const formdata = new FormData()
            formdata.append('lecture',data.lecture)
            formdata.append('title',data.title)
            formdata.append('description',data.description)

            const res = axiosInstance.post(`/courses/${data.id}` , formdata)
            toast.promise(res,{
                loading:"Adding Caurse lecture pls wait...",
                success:'Lectures Added sucessfully',
                error:"Failed to upload the lectures"
            });
            return (await res).data;
        } catch (error) {
            toast.error(error?.response?.dada?.message)
        }
})

export const deleteCaurseLecture = createAsyncThunk('/caurse/lecture/erase',async (data)=>{
        try {
    

            const res = axiosInstance.delete(`/courses?courseId=${data.caurseId}&lectureId=${data.lectureId}`)
            toast.promise(res,{
                loading:"Deleating Caurse lecture pls wait...",
                success:'Lectures deleated sucessfully',
                error:"Failed to delete the lectures"
            });
            return (await res).data;
        } catch (error) {
            toast.error(error?.response?.dada?.message)
        }
})
const LectureSlice = createSlice({
    name:'lectureSlice',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(getCaurseLectures.fulfilled,(state,action)=>{
                
                
                state.lectures=action?.payload?.lectures
            })
            .addCase(addCaurseLecture.fulfilled,(state,action)=>{
                state.lectures=action?.payload?.course?.lectures

            })

    }

})

export default LectureSlice.reducer