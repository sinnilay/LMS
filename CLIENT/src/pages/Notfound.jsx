import { useNavigate } from "react-router-dom"


function Notfound() {
     const navigate= useNavigate();
  return (
   
    <div className="h-screen w-full items-center flex flex-col justify-center gap-5"> 
            <img src="https://static.vecteezy.com/system/resources/thumbnails/012/042/292/small/warning-sign-icon-transparent-background-free-png.png" alt="" width={150} />
            <h1 className="text-5xl items-center font-bold text-gray-200">
                404 PAGE NOT FOUND !!!
            </h1>
            <button onClick={()=>navigate(-1)} className="bg-yellow-400 text-black font-bold border-5 cursor-pointer  rounded-full p-2 w-1/10 text-2xl hover:bg-yellow-500">
                Go Back
            </button>
    </div>
  )
}

export default Notfound