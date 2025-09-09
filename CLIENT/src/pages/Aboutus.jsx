import HomeLayout from "../Layouts/HomeLayout"
import About from "../assets/About.png"
import Caurosel_slice from "../Components/caurosel_slice"
import celebrities from "../Constraints/coroseldata"

function Aboutus() {
    
return(
    <HomeLayout>
        
        <div className="pl-20 pt-20 flex flex-col text-white ">
            <div className="flex items-center gap-60 mx-10">
                <section className="w-1/2 space-y-10">
                    <h1 className="text-5xl text-yellow-400 font-semibold">
                            Affordable and quality <br /> education
                    </h1>
                    <p className="text-xl text-gray-100 font-semibold">
                        Our goal is to provide the affordable and quality education to the world ,We ae providing the 
                        platform for the aspiring teachers and students to share there skills , creativity and knowledge 
                        to each other to empower and contribute in the growth and wellness of mankind . 
                    </p>
                </section>
                <img src="https://media.licdn.com/dms/image/v2/D4D12AQExd0s7g9AxpQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1703166341281?e=2147483647&v=beta&t=6FY186NBgvVVlmCtZ5O3pa6DhK-seHvfeKHaYQXwVsg" alt="" width={"30%"} className=" rounded-4xl mt-14 drop-shadow-2xl" />
            </div>

      <h1 className="text-5xl m-auto mt-20 font-bold text-orange-400 "> 
        <u>MEET OUR TEAM</u>
      </h1>

    <div className="carousel w-1/2 mt-15 mb-10 m-auto h-1/4 border-3 rounded-2xl ">

{celebrities && celebrities.map(celebrity => (<Caurosel_slice 
                                                                    {...celebrity} 
                                                                    key={celebrity.slideNumber} 
                                                                    totalslides={celebrities.length}
                                                                    
                                                                />))}

    </div>
  </div>

     </HomeLayout>
)

}

export default Aboutus
