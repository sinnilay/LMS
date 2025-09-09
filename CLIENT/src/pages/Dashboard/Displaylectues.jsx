import { useEffect, useState } from "react"
import HomeLayout from "../../Layouts/HomeLayout"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { deleteCaurseLecture, getCaurseLectures } from "../../Redux/Slices/LectureSlice"

function Displaylectues() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {state} = useLocation()
    const {lectures} = useSelector((s)=>s.lecture)
    const {role} = useSelector((s)=>s.auth)

    const [currentVideo,setcurrentVideo] = useState(null)
    const [empty,setempty] = useState()

     async function fetchlectures(){
            const res = await  dispatch(getCaurseLectures(state._id));
            // console.log(res);
            const arraylen= res?.payload?.lectures
            // console.log(arraylen.length);
            
            if(arraylen.length == 0) {
                 setcurrentVideo(null)
                  setempty(true)
                  if(role==='ADMIN') setempty(false)
                }
            else if(arraylen.length>0) setcurrentVideo(0)
            
         }
    useEffect(()=>{
        // console.log(state);
        if(!state){
            // console.log(state);
            
            navigate('/courses')
        }
        

         fetchlectures()
     const video = document.getElementById("video");
    video.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    });

        

           
    },[])
    async function ondeleateLecture(caurseId,lectureId){
            // console.log(caurseId,lectureId);
            
            await dispatch(deleteCaurseLecture({caurseId:caurseId,lectureId:lectureId}))
            fetchlectures();
    }
   
  return (
    <HomeLayout>
        {empty?(<div className="w-full h-[90vh] flex items-center justify-center text-3xl font-bold text-white"><h1>Lectures for this caurse comming soon.....</h1></div>):(
        <div className="flex flex-col gap-10 items-center justify-center mx-[5%] min-h-[90vh] py-10 text-white">
            <div className="text-center text-2xl font-semibold text-yellow-500">
                CAURSE NAME : {state?.title}
            </div>
            <div className="flex justify-center gap-10 w-full">
                     {/* LEFT SECTION FOR PLAYING VIDEOS     */}
                    <div className="space-y-5 w-[28rem] p-2 rounded-lg shadow-[0_0_10px_black]">
                         <video 
                         src={lectures && lectures[currentVideo]?.lecture?.secure_url}
                         className="object-fill rounded-tl-lg rounded-tr-lg w-full"
                         controls
                         disablePictureInPicture
                         muted
                         controlsList="nodownload"
                         onContextMenu="return false;"
                         id="video">
                        
                         </video>
                         <div > 
                           <h1 > <span className="text-yellow-500 "> Title {" "} : {" "} </span> {lectures && lectures[currentVideo]?.title }</h1>
                           <p>
                                <span className="text-yellow-500 line-clamp-4">
                                    Decription
                                 </span>

                                {lectures && lectures[currentVideo]?.description}
                           </p>
                         </div>
                    </div>

                {/* DISPLAYING LIST OF LECTURES     */}

                    <ul className="w-[28rem] p-2 rounded-lg shadow-[0_0_10px_black]">
                        <li className="font-semibold text-xl text-yellow-500 flex items-center justify-between">
                            <p>
                                Lectures List:
                            </p>
                            {role==='ADMIN' && (
                                <button onClick={() => navigate("/course/createlecture", {state: {...state}})} className="btn-primary px-2 py-1 font-semibold text-sm bg-green-500 text-white rounded-md ">
                                    Add new lecture
                                </button>
                            )}
                        </li>

                        {lectures && 
                                lectures.map((lecture , idx )=> {
                                    return(
                                        <li className="space-y-2 mt-5 flex gap-20" key = {lecture._id}>
                                                <p className="cursor-pointer" onClick={()=>setcurrentVideo(idx)}>
                                                            <span>
                                                                {"  "} lecture {idx+1} : {" "}
                                                                {lecture.title}
                                                            </span>
                                                </p>
                                                 {role==='ADMIN' && (
                                <button onClick={()=>ondeleateLecture(state?._id,lecture?._id)} className="btn-primary px-2 py-1 font-semibold text-sm bg-red-500 rounded-md">
                                    Delete Lecture
                                </button>
                            )}
                                        </li>
                                    )
                                } )
                                }
                    </ul>

            </div>
        </div> ) }
    </HomeLayout>
  )
}

export default Displaylectues