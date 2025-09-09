import { useState } from "react"
import HomeLayout from "../../Layouts/HomeLayout" 
import { BsPersonCircle } from "react-icons/bs"
import { Link, useNavigate } from "react-router-dom"
import {toast} from "react-hot-toast"
import axiosInstance from "../../Helpers/axiosInstance"

function CreateAdmin() {
    const navigate = useNavigate();

    const [previewImage,setpreviewImage] = useState("")

    const [signupData,setSignupData]=useState({
        fullName:"",
        email:"",
        password:"",
        avatar:""
    })
    function handleUserData(e){
        const {name,value} = e.target
        setSignupData({
            ...signupData,
            [name]:value,

    })}
   
    async function createAccount(e){
        e.preventDefault()
        if (!signupData.email || !signupData.fullName || !signupData.password || !signupData.avatar) {
            return toast.error("please fill all the details")
        }
        if(signupData.fullName.length < 5){
            return toast.error("Name Should be greater then 5 length")
        }
         if(!signupData.email.match( /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)){
            return toast.error("PLEASE ENTER VALID EMAIL")
        }
        const formData = new FormData()
        formData.append('fullName',signupData.fullName)
        formData.append('email',signupData.email)
        formData.append('password',signupData.password)
        formData.append('avatar',signupData.avatar)

        const response =  axiosInstance.post('/user/registerAdmin',formData)
          toast.promise(response,{
            loading:"Please wait while we are saving..",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:(e)=>{
                return(e?.response?.data?.message)
            }
           
        })
        const res  = await response
        
        if (res?.data?.success) navigate('/admin/dashboard')

        setSignupData({
        fullName:"",
        email:"",
        password:"",
        avatar:""
        });
        setpreviewImage('');
    }

    function getimage(event){
        event.preventDefault()
        const image=event.target.files[0];
        if(image){
            setSignupData({
                ...signupData,
                avatar:image
            })
            const fileReader = new FileReader()
            fileReader.readAsDataURL(image)
            fileReader.addEventListener('load',function (){
                // console.log(this.result);
                
                setpreviewImage(this.result)
            })
        }

    
    
    }

  return (
    <HomeLayout>
        <div className="flex flex-col justify-center items-center h-[100vh] overflow-x-auto " >
            <form noValidate onSubmit={createAccount} className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-96 shadow-[0_0_10px_black] ">

            <h1 className="text-center text-3xl font-bold">Admin Registration Page</h1>

            <label htmlFor="image_uploads" className="cursor-pointer items-center">
                {previewImage?
                    (
                        <img src={previewImage} className="w-30 ml-28 rounded-full"/>
                    )
                :  (
                        <BsPersonCircle className="w-85" size={70} />
                   )

                }
            </label>
            
             <input
             onChange={getimage}
             className="hidden"
              type="file"
              id="image_uploads"
              name="image_uploads"
              accept=".jpg,.jpeg,.png,.svg" 
           
              />
                  <div className="flex flex-col gap-1">
                <label htmlFor="fullName" className="font-semibold  ">   Fullname </label>
                <input 
                    type="fullName"
                    name="fullName"
                    required
                    placeholder="ENTER YOUR FULL NAME...."
                    className="px-4 py-2 bg-transparent border"
                    onChange={handleUserData}
                    value={signupData.fullName}
                   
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
                    value={signupData.email}
                   
                />
                
                 

            </div>
                 <div className="flex flex-col gap-1">
                <label htmlFor="Password" className="font-semibold  ">   Password </label>
                <input 
                    type="password"
                    name="password"
                    required
                    placeholder="ENTER YOUR PASSWORD.."
                    className="px-4 py-2 bg-transparent border"
                    onChange={handleUserData}
                    value={signupData.password}
                   
                />
                
                 

            </div>
            <button className=" bg-yellow-500 text-black hover:cursor-pointer hover:bg-yellow-300 hover:ease-in-out duration-400 p-2 font-bold border w-full m-auto text-lg">
                Create  Account
            </button>
               
            </form>
        </div>
        {/* <h1 className="text-3xl font-white font-bold">
             {signupData.fullName} <br />
              {signupData.email}  <br />
               {signupData.password} <br />
               {signupData.avatar}
        </h1> */}
    </HomeLayout>
  )
}

export default CreateAdmin