import { useDispatch, useSelector } from "react-redux"
import { getAllCourses } from "../../Redux/Slices/CouseSlice";
import HomeLayout from "../../Layouts/HomeLayout" 
import { useEffect } from "react";
import { elements } from "chart.js";
import CourseCard from "../../Components/CourseCard";


function CouseList() {
 
    const dispatch = useDispatch();
    const {couseData} = useSelector((state)=>state.course)

    async function Loadcourse(){
        await dispatch(getAllCourses())

    }
    useEffect(() => {
        
      Loadcourse()
    }, []);

  return (
    <HomeLayout>
        <div className="flex min-h-[90vh] pt-12 pl-20 flex-col gap-10 text-white">

                <h1 className="text-3xl font-bold mx-auto">
                    Explore the courses made by <br></br>
                    <span className="font-bold text-yellow-500 text-3xl mx-21">
                        Indusrty experts
                    </span> </h1>
                    <div className="mb-10 flex flex-wrap gap-14">
                         {couseData.map((element)=>{
                            return <CourseCard data={element} key={element._id}/>
                         })} 
                    </div>
               


        </div>
    </HomeLayout>
  )
}

export default CouseList