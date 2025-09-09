import toast from "react-hot-toast"
import axiosInstance from "../../Helpers/axiosInstance"

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"


const initialState={
    key:"",
    subscription_id:"",
    isPaymentVerified:false,
    allPayments:{},
    finalMonths:{},
    monthlySalesRecord:[]
}

export const getRazorpayId = createAsyncThunk('/razorpay/getId' , async ()=>{
    try {
        const res = await axiosInstance.get('/payments/razorpay-key')
        return res.data
    } catch (error) {
        toast.error("FAILED TO LOAD DATA......")
    }
})
export const purchaseCaurseBundle  = createAsyncThunk('/purchasecaurse' , async ()=>{
    try {
        const res = await axiosInstance.post('/payments/subscribe')
        return res.data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
})

export const verifyUserPayment  = createAsyncThunk('/payments/verify' , async (data)=>{
    try {
        const res = await axiosInstance.post('/payments/verify',{
            razorpay_payment_id:data.razorpay_payment_id,
            razorpay_subscription_id:data.razorpay_subscription_id,
            razorpay_signature:data.razorpay_signature
        })
        return res.data
    } catch (error) {
        toast.error(error?.response?.data?.message)
    }
})

export const getpaymentrecord  = createAsyncThunk('/payments/record' , async ()=>{
    try {
        const res =  axiosInstance.get('/payments?count=100')
        toast.promise(res,{
            loading:"Wait while we are loading",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:"Failed to get Payment records..."
        })
        return ( await res).data
    } catch (error) {
        toast.error("Operation failed....")
    }
})

export const cancelCaursebundle  = createAsyncThunk('/payments/cancel' , async ()=>{
    try {
        const res =  axiosInstance.post('/payments/unsubscribe')
        toast.promise(res,{
            loading:"Wait while we are insubscribing..",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:"Failed to get unsubscribe..."
        })
        return ( await res).data
    } catch (error) {
        toast.error("Operation failed....")
    }
})
const razorpaySlice = createSlice({
    name:'razorpay',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
            .addCase(getRazorpayId.fulfilled,(state,action)=>{
                state.key = action?.payload?.key

            })
            .addCase(purchaseCaurseBundle.fulfilled,(state,action)=>{
                state.subscription_id = action?.payload?.subscription_id
                
            })
             .addCase(verifyUserPayment.fulfilled,(state,action)=>{
                toast.success(action.payload.message)
                state.isPaymentVerified = action?.payload?.success
            })
            .addCase(verifyUserPayment.rejected,(state,action)=>{
                toast.error(action.payload.message)
                state.isPaymentVerified = action?.payload?.success
            })
             .addCase(getpaymentrecord.fulfilled,(state,action)=>{
                toast.error(action.payload.message)
                state.allPayments = action?.payload?.allPayments
                state.finalMonths = action?.payload?.finalMonths
                state.monthlySalesRecord = action?.payload?.monthlySalesRecord

            })
    }
    }
)

export default razorpaySlice.reducer;