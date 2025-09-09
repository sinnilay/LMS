import React from 'react'

function Caurosel_slice({slideNumber,image,description,totalslides}) {
  return (
    <>
   <div id={`slide${slideNumber}`} className="carousel-item relative w-full ">
    <div className="flex gap-20 p-15">

    
    <img
      src={image}
      className="w-[45%] border-4 rounded-full ml-5" /> 
      <h1 className="mt-20 font-semibold text-2xl text-gray-100">{description}</h1>
      </div>
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
        <a href={`#slide${(slideNumber == 1 ? totalslides : (slideNumber - 1))}`} className="btn btn-circle">❮</a> 
         <a href={`#slide${(slideNumber) % totalslides + 1}`} className="btn btn-circle">❯</a>
    </div>
     </div>  
  </>
  )
}

export default Caurosel_slice