import { useState } from "react"
import toast from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { createcaurse } from "../../Redux/Slices/CouseSlice"
import HomeLayout from "../../Layouts/HomeLayout"
import { AiOutlineArrowLeft } from "react-icons/ai"


function Createcaurse() {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [userInput,setuserInput] = useState({
     title:"",
     category:"",
     createdBy:"",
     description:"",
     thumbnail:null,
     previewimage:""

  })
 function handleImageUpload (e){
    e.preventDefault();
    const uploadedImage = e.target.files[0];
     if (uploadedImage){
        const fileReader = new FileReader()
        fileReader.readAsDataURL(uploadedImage)
        fileReader.addEventListener('load',function(){
          setuserInput({
            ...userInput,
            previewimage:this.result,
            thumbnail:uploadedImage
          })
        })
     }
  }

  function handleUserInput (e){
    e.preventDefault();
    const {name , value} = e.target
    setuserInput({
      ...userInput,
      [name]:value
    })
  }

   async function onFormSubmit(e){
      e.preventDefault()

      if (!userInput.category || !userInput.createdBy || !userInput.title || !userInput.description || !userInput.thumbnail) {
        return toast.error("ALL FIELDS ARE REQUIRED.......")
      }

      const res= await dispatch(createcaurse(userInput))
      if(res?.payload?.success){

        setuserInput({
              title:"",
              category:"",
              createdBy:"",
              description:"",
              thumbnail:null,
              previewimage:""
        })
        navigate('/courses')
      }

      
  }
  return (
    
      <HomeLayout>
    <div className="flex items-center justify-center h-[100vh]">
           <form
         onSubmit={onFormSubmit}
         className="flex flex-col justify-center gap-5 rounded-lg p-4 text-white w-[700px] my-10 shadow-[0_0_10px_black] relative"
         >
          <Link className="absolute top-0 text-2xl link text-ascent cursor-pointer mt-3"><AiOutlineArrowLeft/></Link>
          <h1 className="text-center text-3xl font-bold ">
            Create New Caurse 
          </h1>
          <main className="grid grid-cols-2 gap-x-10">
                <div className="gap-y-6 ">
                    <div>
                        <label htmlFor="image_upload" className="cursor-pointer">
                              {userInput?.previewimage?(
                                <img className="w-60 h-44 m-auto border" src={userInput?.previewimage} />
                              ):(
                                    <div className="w-full h-44 flex items-center justify-center border">
                                          <h1 className="font-bold text-lg">UPLOAD YOUR Caurse thumbnail</h1>
                                    </div>
                              )}
                        </label>
                        <input 
                        id="image_upload"
                        type="file" 
                        name="image_upload"
                        className="hidden" 
                        accept=".jpg,.jpeg,.png"                 
                        onChange={handleImageUpload}
                        
                        />
                    </div>
                    <div className="flex flex-col gap-1 mt-5">
                              <label htmlFor="title" className="text-lg font-semibold">
                                 Course title 
                              </label>
                              <input
                               type="text" 
                               name="title" 
                               id="title"
                               required
                               placeholder="Enter your title.."
                               className="bg-transparent px-2 py-1 border "
                               value={userInput.title}
                               onChange={handleUserInput}
                                />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex flex-col gap-1">
                              <label htmlFor="createdBy" className="text-lg font-semibold">
                                 Created By :
                              </label>
                              <input
                               type="text" 
                               name="createdBy" 
                               id="createdBy"
                               required
                               placeholder="Mentor name...."
                               className="bg-transparent px-2 py-1 border "
                               value={userInput.createdBy}
                               onChange={handleUserInput}
                                />
                    </div>

                     <div className="flex flex-col gap-1">
                              <label htmlFor="category" className="text-lg font-semibold">
                                 Category :
                              </label>
                              <input
                               type="text" 
                               name="category" 
                               id="category"
                               required
                               placeholder="Mentor name...."
                               className="bg-transparent px-2 py-1 border "
                               value={userInput.category}
                               onChange={handleUserInput}
                                />
                    </div>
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
                               value={userInput.description}
                               onChange={handleUserInput}
                                />
                    </div>
                </div>
          </main>

          <button type="submit" className="w-full py-2 rounded-sm font-semibold bg-yellow-700 text-white border cursor-pointer">
            Create Caurse
          </button>


          </form> 
    </div>
      </HomeLayout>
  )
}

export default Createcaurse