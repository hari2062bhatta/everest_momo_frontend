
import toast from "react-hot-toast";
import { useState } from "react";
import Api from "../config/Api.jsx";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate=useNavigate()
  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    contact: "",
  });

  const getData = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const createUser = async (e) => {
    e.preventDefault();

    if (!user.fullName.trim() || !user.email.trim() || !user.password.trim()) {
      toast.error("Fill all required fields");
      return;
    }

    try {
      const response = await Api.post("/api/user/create", user);

      if (response.data.success) {
        toast.success("User registered successfully");

        setUser({
          fullName: "",
          email: "",
          password: "",
          contact: "",
        });
        navigate("/login")
      }
    } catch (err) {
      toast.error("Registration failed");
      console.log(err);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-10 bg-gray-50">

      <form
        onSubmit={createUser}
        className="w-full max-w-md bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-100"
      >

        <div className="text-center mb-7">
          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Register to get started with us
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>

          <input
            onChange={getData}
            name="fullName"
            value={user.fullName}
            type="text"
            placeholder="Enter your full name"
            required
            className="w-full border border-gray-300 p-3 rounded-lg text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            onChange={getData}
            name="email"
            value={user.email}
            type="email"
            placeholder="Enter your email"
            required
            className="w-full border border-gray-300 p-3 rounded-lg text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            onChange={getData}
            name="password"
            value={user.password}
            type="password"
            placeholder="Create a password"
            required
            className="w-full border border-gray-300 p-3 rounded-lg text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact
          </label>

          <input
            onChange={getData}
            name="contact"
            value={user.contact}
            type="tel"
            placeholder="Enter your phone number"
            className="w-full border border-gray-300 p-3 rounded-lg text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition duration-200"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-orange-600 font-semibold hover:underline"
          >
            Login
          </a>
        </p>

      </form>
    </div>
  );
};

export default Register;
