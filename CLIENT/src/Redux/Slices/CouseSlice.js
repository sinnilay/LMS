import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import toast from "react-hot-toast"
import axiosInstance from "../../Helpers/axiosInstance"
import { data } from "react-router-dom"

const initialState={
    couseData:[]
}

export const getAllCourses= createAsyncThunk('/course/get',async()=>{
    try {
        const response = axiosInstance.get('/courses');
        toast.promise(response,{
            loading:"Loading courses....",
            success:"Courses loaded sucessfully",
            error:"Failed to get the courses"
        })
        return  (await response).data.courses
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
})
export const deleteCourse = createAsyncThunk("/course/delete", async (id) => {
    try {
        const response = axiosInstance.delete(`/courses/${id}`);
        toast.promise(response, {
            loading: "deleting course ...",
            success: "Courses deleted successfully",
            error: "Failed to delete the courses",
        });

        return (await response).data;
    } catch(error) {
        toast.error(error?.response?.data?.message);
    }
}); 
export const createcaurse = createAsyncThunk('/course/create', async(data)=>{
    try {
        const formData = new FormData()
        formData.append('title',data?.title)
        formData.append('description',data?.description)
        formData.append('category',data?.category)
        formData.append('createdBy',data?.createdBy)
        formData.append('thumbnail',data?.thumbnail)
        const response = axiosInstance.post('/courses',formData);
        toast.promise(response,{
            loading:"Plases wait while we are submitting the course....",
            success:"Courses submitted sucessfully",
            error:"Failed to submit  the course"
        })
        return  (await response).data
    } catch (error) {
         toast.error(error?.response?.data?.message)
    }
})

const courseSlice = createSlice({
    name:"courses",
    initialState,
    reducers:{},
    extraReducers:(builder) =>{
        builder.addCase(getAllCourses.fulfilled,(state,action)=>{
            if(action.payload){
                state.couseData=[...action.payload];
            }
        })
    }

})

export default courseSlice.reducer;

