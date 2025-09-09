import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Homepage from "./pages/Homepage"

import './App.css'
import Footer from './Components/Footer'
import HomeLayout from './Layouts/HomeLayout'
import Aboutus from './pages/Aboutus'
import Notfound from './pages/Notfound'
import Signup from './pages/Signup'
import Login from './pages/Login'
import CouseList from './pages/Courses/CouseList'
import ContactUs from './pages/ContactUs'
import Denied from './pages/Denied'
import CourseDescription from './pages/Courses/CourseDescription'
import RequireAuth from './Components/Auth/RequireAuth'
import Createcaurse from './pages/Courses/Createcaurse'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Checkout from './pages/payments/Checkout'
import CheckoutSuccess from './pages/payments/Checkoutsucess'
import CheckoutFailure from './pages/payments/Chechkoutfailure'
import Displaylectues from './pages/Dashboard/Displaylectues'
import Createlecture from './pages/Dashboard/Createlecture'
import AdminDashboard from './pages/Dashboard/Admindashboard'
import ChangePassword from './pages/ChangePassword'
import CreateAdmin from './pages/Dashboard/CreateAdmin'


function App() {
    

  return (
 <>
  <Routes>
      
      <Route path='*' element={<Notfound/>}></Route>
      <Route path='/' element={<Homepage/>}></Route>
      <Route path='/about' element={<Aboutus/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
       <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/courses' element={<CouseList/>}></Route>
        <Route path='/contactus' element={<ContactUs/>}></Route>
        <Route path='/denied' element={<Denied/>}></Route>
        <Route path='/course/description/' element={<CourseDescription/>}></Route>
        <Route element= {<RequireAuth allowedRoles={['ADMIN']}/>} >
              <Route path='/course/create' element={<Createcaurse/>}></Route>
              <Route path='/course/createlecture' element={<Createlecture/>}></Route>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/create" element={<CreateAdmin />} />
              
        </Route>
        <Route element= {<RequireAuth allowedRoles={['ADMIN','USER']}/>} >
              <Route path='/user/changePassword' element={<ChangePassword/>}></Route>
              <Route path='/user/profile' element={<Profile/>}></Route>
              <Route path='/user/edit_profile' element={<EditProfile/>}></Route>
              <Route path='/checkout' element={<Checkout/>}></Route>
              <Route path='/checkout/success' element={<CheckoutSuccess/>}></Route>
              <Route path='/checkout/failed' element={<CheckoutFailure/>}></Route>
              <Route path='/course/displaylecture' element={<Displaylectues/>}></Route>
            
              
      </Route>

  </Routes>
  
 
 </>
  )
}

export default App
