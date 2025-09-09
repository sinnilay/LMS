import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { Link, useLocation, useNavigate } from "react-router-dom"
import HomeLayout from "../../Layouts/HomeLayout"
import toast from "react-hot-toast"
import { addCaurseLecture } from "../../Redux/Slices/LectureSlice"
import { AiOutlineArrowLeft } from "react-icons/ai"


function Createlecture() {
    const dispatch = useDispatch()
  const navigate = useNavigate()
  const {state} = useLocation()
  const [lectureData,setlectureData] = useState({
       title:"",
       description:"",
       lecture:null,
       videoSrc:"",
       id:state?._id
  
    })
    function videoUploader (e){
    e.preventDefault();
    const uploadedImage = e.target.files[0];
     if (uploadedImage){
        const fileReader = new FileReader()
        fileReader.readAsDataURL(uploadedImage)
        fileReader.addEventListener('load',function(){
          setlectureData({
            ...lectureData,
            videoSrc:this.result,
            lecture:uploadedImage
          })
        })
     }
    }

    
  function handleUserInput (e){
    e.preventDefault();
    const {name , value} = e.target
    setlectureData({
      ...lectureData,
      [name]:value
    })
 }

  async function onFormSubmit(e){
      e.preventDefault()

      if (!lectureData.title || !lectureData.description || !lectureData.videoSrc) {
        return toast.error("ALL FIELDS ARE REQUIRED.......")
      }

      const res= await dispatch(addCaurseLecture(lectureData))
      if(res?.payload?.success){
        
        setlectureData({
            ...lectureData,
              title:"",
             
             
              description:"",
       
              videoSrc:""
        })
        navigate(-1)
      }

      
  }
  useEffect(() => {
    
    if(!state) navigate('/courses')
  }, []);
  return (
   <HomeLayout>
    <div className="flex items-center justify-center h-[100vh]">
           <form
         onSubmit={onFormSubmit}
         className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-[700px] my-10 shadow-[0_0_10px_black] relative"
         >
          <Link className="absolute top-0 text-2xl link text-ascent cursor-pointer mt-3"><AiOutlineArrowLeft/></Link>
          <h1 className="text-center text-3xl font-bold ">
            Create New lecture
          </h1>
          <main className="grid grid-cols-2 gap-x-10">
                <div className="gap-y-6 ">
                    <div>
                        <label htmlFor="video_upload" className="cursor-pointer">
                              {lectureData?.videoSrc?(
                                <video 
                                className="w-60 h-44 m-auto border"
                                 src={lectureData?.videoSrc}
                                 controls
                                  />
                              ):(
                                    <div className="w-full h-44 flex items-center justify-center border">
                                          <h1 className="font-bold text-lg">UPLOAD YOUR Caurse Lecture</h1>
                                    </div>
                              )}
                        </label>
                        <input 
                        id="video_upload"
                        type="file" 
                        name="video_upload"
                        className="hidden" 
                        accept=".mp4"                 
                        onChange={videoUploader}
                        
                        />
                    </div>
                    <div className="flex flex-col gap-1 mt-5">
                              <label htmlFor="title" className="text-lg font-semibold">
                                 Lecture title 
                              </label>
                              <input
                               type="text" 
                               name="title" 
                               id="title"
                               required
                               placeholder="Enter your title.."
                               className="bg-transparent px-2 py-1 border "
                               value={lectureData.title}
                               onChange={handleUserInput}
                                />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
             
                           <div className="flex flex-col gap-1">
                              <label htmlFor="description" className="text-lg font-semibold">
                                 Description :
                              </label>
                              <textarea
                               type="text" 
                               name="description" 
                               id="description"
                               required
                               placeholder="Mentor name...."
                               className="bg-transparent px-2 py-1 h-25 border "
                               value={lectureData.description}
                               onChange={handleUserInput}
                                />
                    </div>
                </div>
          </main>

          <button type="submit" className="w-full py-2 rounded-sm font-semibold bg-yellow-700 text-white border cursor-pointer">
                                Upload Lecture
          </button>


          </form> 
     </div>
    </HomeLayout>
  )
}

export default Createlecture