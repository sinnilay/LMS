import { useState } from "react"
import HomeLayout from "../Layouts/HomeLayout"
import toast from "react-hot-toast";
import axiosInstance from "../Helpers/axiosInstance";


function ChangePassword() {

    const[inputData,setInputData] = useState({
        oldPassword:"",
        newPassword:""
    })

    function onInputchange(e){
        const {name,value} = e.target;
        setInputData({
            ...inputData,
            [name]:value
        })
    }

    async function onSubmit(e){
        e.preventDefault()
        if(inputData.oldPassword=== inputData.newPassword) {
           return  toast.error("Old password and newpaswoord could not be same..")
        }
        const res = axiosInstance.post('/user/change-password',inputData)
        
        
        toast.promise(res,{
            loading:"Please wait while we are saving..",
            success:(data)=>{
                return(data?.data?.message)
            },
            error:(e)=>{
                return(e?.response?.data?.message)
            }
           
        })

        const response = await res
       
        
        if(response?.data?.success){
            setInputData ({
                  oldPassword:"",
                 newPassword:""
            })
        }
    }
  return (
    <HomeLayout>
        <div className="h-[90vh] w-auto flex justify-center items-center " >
                <form onSubmit={onSubmit} className=" shadow-[0_0_10px_black] p-5  w-[25%] flex flex-col gap-5 ">
                    <h1 className="text-4xl font-bold  items-center justify-center flex">
                        Change Password
                    </h1>
                     <div className="flex flex-col gap-2">
                      <label className="text-xl font-semibold text-gray-300" htmlFor="oldPassword">Oldpassword {" "}: </label>
                    <input
                     type="text"
                     name="oldPassword"
                     id="oldPassword"
                     onChange={onInputchange}
                     value={inputData.oldPassword}
                     className="bg-transparent border-2 py-3 px-2 rounded-lg"
                    />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xl font-semibold text-gray-300" htmlFor="">newPassword {" "}: </label>
                    <input
                     type="text"
                     name="newPassword"
                     id="newPassword"
                     onChange={onInputchange}
                     value={inputData.newPassword}
                     className="bg-transparent border-2 py-3 px-2 rounded-lg"
                    />
                    </div>
                    <button className="bg-yellow-500 hover:bg-yellow-600 cursor-pointer py-3 px-2 font-bold text-xl rounded-lg " type="submit">CHANGE</button>
                    
                </form>
        </div>
    </HomeLayout>
  )
}

export default ChangePassword