import { useState } from "react";
import Api from "../config/Api";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const forgotPassword = async (e) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Please enter your email");
    }

    try {
      const response = await Api.post("/api/user/forgotpassword", {
        email,
      });

      if (response.data.success) {
        toast.success("Successfully sent email");
        setMessage("Email sent! Please check your inbox and click the reset link.");
      } else {
        toast.error("Invalid email");
        setMessage("Invalid email");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-6">
      <form
        onSubmit={forgotPassword}
        className="w-full max-w-sm border rounded-lg p-4 sm:p-6 shadow-sm flex flex-col gap-4"
      >
        <div className="text-center">
          <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
            Forgot Password?
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Enter your email to receive a password reset link.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border rounded-md p-2.5 text-sm outline-none focus:border-green-500"
          />
        </div>

        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white rounded-md p-2.5 text-sm font-medium transition"
        >
          Send Reset Link
        </button>

        {message && (
          <p className="text-sm text-center text-gray-600 break-words">{message}</p>
        )}

        <a
          href="/login"
          className="text-sm text-center text-blue-600 hover:underline"
        >
          Back to Login
        </a>
      </form>
    </div>
  );
};

export default ForgotPassword;