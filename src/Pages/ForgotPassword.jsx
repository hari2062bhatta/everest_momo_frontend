import { useState } from "react";
import Api from "../config/Api";
import toast from "react-hot-toast";


const ForgotPassword=()=>{

    const [email,setEmail]=useState()
    const [message,setMessage]=useState()
    const forgotPassword=async(e)=>{
        e.preventDefault();
        if(!email){
            return alert("please enter your email ")
        }
        try{
            const response=await Api.post("/api/user/forgotpassword",{
                email,
            })
                
            if(response.data.success){
                toast.success("successfully sent email ")
                setMessage("email is sent to your devices please click in link and verify")
            }
            else{
                toast.error("invalid email")
                setMessage("invalid email ")
            }
        }
        catch(err){

        }
    }
    return <div className="flex flex-col items-center gap-3 mt-2">
        <h1 className="text-green-300 text-md">Forgot Password </h1>
        <form onSubmit={forgotPassword} className="border p-3  flex flex-col gap-2 rounded-md ">
            <label>Enter Email</label>
            <input onChange={(e)=>setEmail(e.target.value)} className="border p-2 text-sm rounded-md" type="text" />
            <input  className="p-2 text-sm bg-green-400 rounded-md cursor-pointer" type="submit" value="submit"/>
        <a className="text-blue-600 text-end text-sm cursor-pointer underline " href="/login">Back to Login</a>
        </form>
        {
            message &&<p>
                {message}
            </p>
        }
    </div>
}

export default ForgotPassword;