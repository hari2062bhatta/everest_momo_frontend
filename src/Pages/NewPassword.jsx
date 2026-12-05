import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";

import Api from "../config/Api";
const NewPassword =() => {
  const [password, setPassword] = useState();
  const navigate=useNavigate()
  const {reset_token}=useParams()
  console.log(reset_token)
  const setNewPassword = async (e) => {
    e.preventDefault();
    if (!password||!reset_token) {
      return alert("someting went wrong ");
    }
    try{
        const response=await Api.put("/api/user/resetpassword",{
            newPassword:password,
            token:reset_token
        })
        if(response.data.success){
            toast.success("successfully set new password ")

            navigate("/login")
        }
        else{
            toast.error("reset password unsuccessfull")
            console.log("password change unsuccessfull")
        }
    }
    catch(err){
        console.log(err)
    }

  };
  return (
    <div className="flex flex-col items-center gap-3 mt-6 sm:mt-10 px-4">
      <h1 className="text-green-300 text-base sm:text-lg">Forgot Password </h1>
      <form
        onSubmit={setNewPassword}
        className="w-full max-w-sm border p-4 sm:p-5 flex flex-col gap-2 rounded-md"
      >
        <label>Enter New Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 text-sm rounded-md"
          type="text"
        />
        <input
          className="p-2 text-sm bg-green-400 rounded-md cursor-pointer"
          type="submit"
          value="submit"
        />
        <a
          className="text-blue-600 text-end text-sm cursor-pointer underline "
          href="/login"
        >
          Back to Login
        </a>
      </form>
    </div>
  );
};

export default NewPassword;