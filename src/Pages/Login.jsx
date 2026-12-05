
import toast from "react-hot-toast";
import { useState, useContext } from "react";
import Api from "../config/Api.jsx";
import { authContext } from "../context/AuthProvider.jsx";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(authContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await Api.post("/api/user/login", {
        email,
        password,
      });

      if (response.data.success) {
        login(response.data.data);
        toast.success("login successfull");

        if (response.data.data.role === "admin") {
          navigate("/admin/");
        } else {
          navigate("/");
        }
      } else {
        toast.error("invalid email or password");
      }
    } catch (err) {
      toast.error("invalid email or password");
      console.log(err.response);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-10 bg-gray-50">

      <form
        onSubmit={loginUser}
        className="w-full max-w-md bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-100"
      >

        <div className="text-center mb-7">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome Back
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Login to your account to continue
          </p>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Enter your email"
            required
            className="w-full border border-gray-300 p-3 rounded-lg text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Enter your password"
            required
            className="w-full border border-gray-300 p-3 rounded-lg text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div className="flex justify-end mb-5">
          <a
            href="/forgotpassword"
            className="text-sm text-orange-600 hover:text-orange-700 hover:underline"
          >
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-orange-600 font-semibold hover:underline"
          >
            Register
          </a>
        </p>

      </form>
    </div>
  );
};

export default Login;
