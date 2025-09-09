import { useDispatch, useSelector } from "react-redux"
import HomeLayout from "../Layouts/HomeLayout"
import { Link, useNavigate } from "react-router-dom"
import { cancelCaursebundle } from "../Redux/Slices/RazorpaySlice"
import { getProfileDispatcher } from "../Redux/Slices/AuthSlice"
import toast from "react-hot-toast"


function Profile() {

  
    const dispatch = useDispatch()
    const userData = useSelector((s)=>s?.auth?.data)
    const navigate = useNavigate()
    async function handleCancellation(){
     const res= await dispatch(cancelCaursebundle())
      await dispatch(getProfileDispatcher())

      if (res?.success) {
        toast.success("Subscription cancelled")
       
      }
      navigate('/')

       

    }

  return (
    <HomeLayout>
            <div className="min-h-[90vh] flex items-center justify-center">
                    <div className="my-10 flex flex-col gap-4 rounded-lg p-4 text-white w-90 shadow-[0_0_10px_black]">
                        <img src={userData?.avatar?.secure_url} 
                        alt="" 
                        className="w-40 m-auto rounded-full border-black"
                        />
                        <h3 className="text-xl font-semibold text-center capitalize ">
                          {userData?.fullName}

                        </h3>
                        <div className="grid grid-cols-2">
                               <p>Email: </p><p>{userData?.email}</p> 
                              
                               <p>Role: </p><p>{userData?.role}</p> 
                            
                               <p>Subscription: </p>
                               <p>{userData?.subscription?.status === 'active'? "ACTIVE" : "INACTIVE"}</p>
                   </div>
                   <div className="flex items-center justify-between gap-2">
                       <Link 
                       
                        className="w-1/2 bg-yellow-600 hover:bg-yellow-500 transition-all ease-in-out duration-200 rounded-sm font-semibold cursor-pointer px-2 py-1">
                                  <button onClick={navigate('/user/changePassword')} >
                                    Change Password
                                  </button>
                          </Link>   
                       <Link 
                       to="/user/edit_profile"
                        className="w-1/2 bg-yellow-600 hover:bg-yellow-500 transition-all ease-in-out duration-200 rounded-sm font-semibold cursor-pointer px-2 py-1">
                                  <button>
                                   Edit Profile
                                  </button>
                          </Link> 
                   </div>
                   {userData?.subscription?.status === 'active' && 
                   (
                    <button onClick={handleCancellation} className="w-full bg-red-600 hover:bg-red-500 transition-all ease-in-out duration-200 rounded-sm font-semibold cursor-pointer px-2 py-1">
                      Cancel Subscription
                    </button>
                   )}

                    </div>


            </div>
    </HomeLayout>
  )
}

export default Profile