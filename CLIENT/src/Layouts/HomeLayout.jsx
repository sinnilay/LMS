import {AiFillCloseCircle} from 'react-icons/ai';
import {FiMenu} from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';

import Footer from '../Components/Footer';
import { useDispatch, useSelector } from 'react-redux';
import { logoutDispatcher } from '../Redux/Slices/AuthSlice';
function HomeLayout({ children }) {

    const dispatch=useDispatch()
    const navigate=useNavigate()

    const islogedIn= useSelector((state)=>state?.auth?.isloggedIn);

    const role= useSelector((state)=>state?.auth?.role);



    function changeWidth() {
        const drawerSide = document.getElementsByClassName("drawer-side");
        drawerSide[0].style.width = 'auto';
    }

    function hideDrawer() {
        const element = document.getElementsByClassName("drawer-toggle");
        element[0].checked = false;

        const drawerSide = document.getElementsByClassName("drawer-side");
        drawerSide[0].style.width = '0';
    }

    async function handleLogout(){
            
            try {
                const res = await dispatch(logoutDispatcher())
                navigate('/')
            } catch (error) {
                
            }
            
    }

    return (
        <div className="min-h-[90vh]">
            <div className="drawer absolute left-0 z-50 w-fit">
                <input className="drawer-toggle" id="my-drawer" type="checkbox" />
                <div className="drawer-content">
                    <label htmlFor="my-drawer" className="cursor-pointer relative">
                        <FiMenu 
                            onClick={changeWidth}
                            size={"32px"}
                            className="font-bold text-white m-4"
                        />
                    </label>
                </div>
                <div className="drawer-side w-0">
                    <label htmlFor="my-drawer" className="drawer-overlay">
                    </label>
                    <ul className="menu p-4 w-48 sm:w-80 bg-base-200 text-base-content relative">
                        <li className="w-fit absolute right-2 z-50">
                            <button onClick={hideDrawer}>
                                <AiFillCloseCircle size={24} />
                            </button>
                        </li>
                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        {islogedIn && role === "ADMIN"&& (
                            <>
                             <li>
                            <Link to="/admin/dashboard">Admin Dashboard</Link>
                             </li>
                               <li>
                            <Link to="/course/create">ADD CAURSES</Link>
                             </li></>
                        )}
                        <li>
                            <Link to="/courses">All Courses</Link>
                        </li>

                        <li>
                            <Link to="/contactus">Contact Us</Link>
                        </li>

                        <li>
                            <Link to="/about">About Us</Link>
                        </li>

                        {!islogedIn && (
                            <li className='w-[90%] mt-175'> 
                            <div className="w-full flex justify-center items-center">
                                <button className="btn-primary px-4 py-1 font-semibolb rounded-md w-full bg-pink-500">
                                    <Link to="/login">Login</Link>
                                </button>
                                <button className="btn-secondaryfont-semibolb rounded-md w-full px-4 py-1 bg bg-green-600">
                                    <Link to="/signup">Signup</Link>
                                </button>
                            </div>
                            </li>
                        )}

                        {islogedIn && (
                            <li className='w-[85%] '> 
                            <div className="w-full flex justify-center items-center">
                                <button className="btn-primary px-4 py-1 font-semibolb rounded-md w-full bg-pink-500">
                                    <Link to="/user/profile">Profile</Link>
                                </button>
                                <button className="btn-secondaryfont-semibolb rounded-md w-full px-4 py-1 bg bg-green-600">
                                    <Link onClick={handleLogout}>Logout</Link>
                                </button>
                            </div>
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            { children }

            <Footer />
        </div>
    );
}

export default HomeLayout;
