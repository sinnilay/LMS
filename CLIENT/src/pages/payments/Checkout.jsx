import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { getRazorpayId, purchaseCaurseBundle, verifyUserPayment } from "../../Redux/Slices/RazorpaySlice"
import { useEffect } from "react"
import toast from "react-hot-toast"
import Homelayout  from "../../Layouts/HomeLayout"
import {BiRupee} from "react-icons/bi"

function Checkout() {
        const dispatch = useDispatch()
        const navigate = useNavigate()
        const razorpayKey = useSelector((s)=>s.razorpay.key)
        const subscriptionId = useSelector((s)=>s.razorpay.subscription_id)
        const isPaymentVerifyed = useSelector((s)=>s.razorpay.isPaymentVerified)
        const userData = useSelector((s)=>s?.auth?.data)
        const paymentDetails = {
          razorpay_payment_id:"",
          razorpay_subscription_id:"",
          razorpay_signature:""
        }

         async function handleSubscription(e) {
            e.preventDefault()
            if (!razorpayKey || !subscriptionId){
              return toast.error("Something went wrong")
            }
           const options = {
            key:razorpayKey,
            subscription_id:subscriptionId,
            name:"Caursify pvt.ltd",
            description:"Subscription",
              method: {
                 upi: true,
                 card: true,
               netbanking: true
             },
            theme:{
              color:"#F37254"
            },
            prefill:{
                email:userData.email,
                name:userData.fullName
            },
            handler: async function (response) {
                    paymentDetails.razorpay_payment_id= response.razorpay_payment_id
                    paymentDetails.razorpay_subscription_id= response.razorpay_subscription_id
                    paymentDetails.razorpay_signature= response.razorpay_signature

                    toast.success("PAYMENT SUCESSFUL...")

                   const res=  await dispatch(verifyUserPayment(paymentDetails))
                   res?.payload?.success ? navigate('/checkout/success') : navigate("/checkout/failed")

               }

           }

           const paymentObject = new window.Razorpay(options)
           paymentObject.open()
         }

        async function load() {
          await dispatch(getRazorpayId());
          await dispatch(purchaseCaurseBundle())
        }
        
        useEffect(() => {
          load()
        }, []);
  return (
    
      <Homelayout>

      <form
       onSubmit={handleSubscription}
       className="min-h-[90vh] flex items-center justify-center ">
        <div className="w-80 h-[26rem] flex flex-col justify-center shadow-[0_0_10px_black] rounded-lg relative">
            <h1 className="bg-yellow-500 absolute top-0 w-full text-center p-4 text-2xl font-bold rounded-tl-lg rounded-tr-lg">  Subscription Bundle</h1>
            <div className="px-4 space-y-2 text-center">
                    <p className="text-[17px]">
                        This purchase will allow you to acess all available caurses 
                        of out Platform  {" "} <br /> 
                        <span className="text-yellow-500 font-bold">
                           
                                    1 year duration <br />
                        </span>
                         All the existing and new launced caurses will be also available
                        
                    </p>
                    <p className="flex items-center justify-center gap-1 text-2xl font-bold text-yellow-500"> <BiRupee/> <span>499</span> only</p>

                    <div className="text-gray-200">
                     <p> 100% refund on cancellation</p>
                     <p>* Terms and condition applied</p>

                    </div>
                      <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 transition-all ease-in-out duration-200 absolute bottom-0 w-full left-0 cursor-pointer p-2 text-xl font-bold rounded-bl-2xl rounded-br-2xl">
                        Buy Now
                      </button>

            </div>
        </div>

      </form>
      </Homelayout>
  )
}

export default Checkout