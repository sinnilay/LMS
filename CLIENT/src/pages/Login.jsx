import { useState } from "react"
import HomeLayout from "../Layouts/HomeLayout" 
import { BsPersonCircle } from "react-icons/bs"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import {toast} from "react-hot-toast"
import { createAccountdispatcher, loginDispatcher } from "../Redux/Slices/AuthSlice"
function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [passwordshowButton,setpasswordshowButton] = useState({
        show:true,
        text:"Show"
    })
  
    function change_show_hide(){
        if(passwordshowButton.show)  {
            setpasswordshowButton({
                 show:false,
                 text:"Hide"
            })
        }
        else{
            setpasswordshowButton({
                 show:true,
                 text:"Show"
            })
        }
    }

    const [loginData,setloginData]=useState({
        email:"",
        password:"",
        
    })
    function handleUserData(e){
        const {name,value} = e.target
        setloginData({
            ...loginData,
            [name]:value,

    })}
   
    async function onLogin(e){
        e.preventDefault()
        if (!loginData.email || !loginData.password ) {
            return toast.error("please fill all the details")
        }
       

        const response = await dispatch(loginDispatcher(loginData))
        console.log(response);
        
        if (response?.payload?.success) navigate('/')

        setloginData({
        email:"",
        password:"",
         });
      
    }


  return (
    <HomeLayout>
        <div className="flex flex-col justify-center items-center h-[100vh] overflow-x-auto " >
            <form noValidate onSubmit={onLogin} className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-96 shadow-[0_0_10px_black] ">

            <h1 className="text-center text-3xl font-bold"> Login Page</h1>
            <div className="flex flex-col gap-1">
                <label htmlFor="email" className="font-semibold  ">   Email </label>
                <input 
                    type="email"
                    name="email"
                    required
                    placeholder="ENTER YOUR EMAIL.."
                    className="px-4 py-2 bg-transparent border"
                    onChange={handleUserData}
                    value={loginData.email}
                   
                />
                
                 

            </div>
                 <div className="flex flex-col gap-1">
                <label htmlFor="Password" className="font-semibold  ">   Password </label>
                <input 
                    type={passwordshowButton.show?"password":"text"}
                    name="password"
                    required
                    placeholder="ENTER YOUR PASSWORD.."
                    className="px-4 py-2 bg-transparent border"
                    onChange={handleUserData}
                    value={loginData.password}
                   
                />
                <h1 onClick={change_show_hide} className="relative left-75 cursor-pointer  w-[10%]">{passwordshowButton.text}</h1>
                
                 

            </div>
            <button className=" bg-yellow-500 text-black hover:cursor-pointer hover:bg-yellow-300 hover:ease-in-out duration-400 p-2 font-bold border w-full m-auto text-lg">
                Login
            </button>
                <p className="m-auto text-gray-200">
                    Does not have a account create one? <Link className="text-blue-400" to={"/signup"}>Signup</Link>
                </p>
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

export default Login