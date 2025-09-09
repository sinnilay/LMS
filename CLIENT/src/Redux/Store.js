import { configureStore } from "@reduxjs/toolkit";
import authSliceReducer from "./Slices/AuthSlice"
import CourseSliceReducer from "./Slices/CouseSlice"
import RazorpaySliceReducer from './Slices/RazorpaySlice'
import lectureSlicereducer from "./Slices/LectureSlice"
import statSliceReducer from "./Slices/StatSlice"


export  function getCaurselecture() {
    
}

const store=configureStore({
    reducer:{
        auth:authSliceReducer,
        course:CourseSliceReducer,
        razorpay:RazorpaySliceReducer,
        lecture:lectureSlicereducer,
         stat: statSliceReducer
    },
    devTools:true
})

export default store;