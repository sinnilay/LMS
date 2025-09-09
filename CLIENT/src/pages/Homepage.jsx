import React from 'react'
import HomeLayout from '../Layouts/HomeLayout'
import { Link } from 'react-router-dom'
import P1 from "../assets/P1.png"
function Homepage() {
  return (
  
    
    <HomeLayout>

        <div className=' pt-10 text-white flex items-center justify-center gap-10 mx-16 h-[90vh]'>

            <div className=" w-1/2 space-y-6 ">

                <h1 className='text-5xl font-semibold '>
                        Find Out best 
                        <span className='text-yellow-500 font-bold ml-2'>
                            Online Courses 
                        </span>
                </h1>
                <p className="text-xl text-gray-200">
                    We have a Large Library of courses tought by highly skilled and qualifyed faculties at a very affordable cost.
                </p>

                <div className='space-x-6'>
                   <Link to="/courses">
                     <button className='bg-yellow-500 px-5 py-3 rounded-md font-semibold text-lg cursor-pointer hover:bg-yellow-600 transition-all ease-in-out duration-75'>
                        Esplore courses
                     </button>
                    </Link>  
                    <Link to="/courses">
                     <button className='border border-yellow-500 px-5 py-3 rounded-md font-semibold text-lg cursor-pointer hover:bg-yellow-600 transition-all ease-in-out duration-75'>
                        Esplore courses
                     </button>
                    </Link>  
                </div>
            </div>
                <div className='w-1/2 flex items-center justify-center'>
                        <img src={P1} alt="IMG" width={720} />
                </div>
        </div>

    </HomeLayout>
    
   
  )
}

export default Homepage