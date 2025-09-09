import { useNavigate } from "react-router-dom"

function Denied() {
    const navigate = useNavigate()
  return (
        <main className="h-screen w-full flex flex-col justify-center items-center bg-[#1A2238] ">
            <h1 className="text-7xl font-extrabold text-white tracking tracking-widest">
                    403 
            </h1>
            <div className="bg-black text-white p-3 text-5xl rounded mt-10 absolute">
                Access denied
            </div>
            <button onClick={()=>navigate(-1)} className="mt-30 p-3 bg-yellow-200 text-black font-extrabold border-3 rounded-4xl cursor-pointer text-md hover:bg-amber-400">
                    Go back
            </button>
        
        </main>
  )
}

export default Denied