import { useState } from "react"
import HomeLayout from "../Layouts/HomeLayout"
import { Link } from "react-router-dom"
import axiosInstance from "../Helpers/axiosInstance";
import toast from "react-hot-toast";


function ContactUs() {
    let [contactusData,setcontactusData] = useState({
        email:"",
        name:"",
        message:""

    })
    function handleUserData(e){
        const {name,value} = e.target;
        setcontactusData({
            ...contactusData,
            [name]:value
        })

    }
    async function onsubmit(e){
        e.preventDefault()
        try {
        const res = axiosInstance.post("/contact",contactusData)
        toast.promise(res,{
            loading:"Please wait while we are done....",
            success:"Message send sucesfuly..",
            error:"FAILED TO SEND MSG...."
        })
      
           const response = await res;
            // console.log(response)
            
        if(response?.data?.success){
            setcontactusData({
                 email:"",
                name:"",
                message:""
            })
        }
      } catch (error) {
        // console.log({"error":error});
        
        toast.error(error.message)
            setcontactusData({
                 email:"",
                name:"",
                message:""
            })
      }

    }
  return (
    <HomeLayout>
         <div className="flex flex-col justify-center items-center h-[100vh] overflow-x-auto " >
            <form  onSubmit={onsubmit} className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-96 shadow-[0_0_10px_black] ">

            <h1 className="text-center text-3xl font-bold"> Contectus Page</h1>
               <div className="flex flex-col gap-1">
                <label htmlFor="email" className="font-semibold  ">   Name </label>
                <input 
                    type="text"
                    name="name"
                    required
                    placeholder="ENTER YOUR EMAIL.."
                    className="px-4 py-2 bg-transparent border"
                    onChange={handleUserData}
                    value={contactusData.name}
                   
                />
                
                 

            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="email" className="font-semibold  ">   Email </label>
                <input 
                    type="email"
                    name="email"
                    required
                    placeholder="ENTER YOUR EMAIL.."
                    className="px-4 py-2 bg-transparent border"
                    onChange={handleUserData}
                    value={contactusData.email}
                   
                />
                
                 

            </div>
                 <div className="flex flex-col gap-1">
                <label htmlFor="Password" className="font-semibold  ">   Mesaage </label>
                <textarea
                name="message"
                required
                placeholder="ENTER YOUR Message.."
                className="px-4 py-2 bg-transparent border w-full h-50"
                onChange={handleUserData}
                value={contactusData.message}
/>
                
                 

            </div>
            <button className=" bg-yellow-500 text-black hover:cursor-pointer hover:bg-yellow-300 hover:ease-in-out duration-400 p-2 font-bold border w-full m-auto text-lg">
                Send
            </button>
           
            </form>
        </div>
    </HomeLayout>

  )
}

export default ContactUs