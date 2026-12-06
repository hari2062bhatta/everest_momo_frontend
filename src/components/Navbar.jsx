import { FaInstagramSquare, FaFacebook, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { useNavigate, NavLink } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { authContext } from "../context/AuthProvider";
import { cartContext } from "../context/CartProvider";
import toast from "react-hot-toast";
import momo from "../assets/momo.png";

const Navbar = () => {
  const { cart,getCart  } = useContext(cartContext);
  const { user, logout } = useContext(authContext);

  useEffect(()=>{
         if(user) getCart()
         
          },[user])
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
 
  const totalItem = cart.reduce((total, item) => {
    return total + item.qty;
  }, 0); 

  const closeMenu = () => setMenuOpen(false);
          
  const handleLogout = () => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="font-semibold">Are you sure you want to logout?</p>

        <div className="flex gap-2">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              logout();
              toast.success("Logout successful");
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-md"
          >
            Yes
          </button>

          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-300 px-4 py-2 rounded-md"
          >
            Cancel
          </button>
        </div>
      </div>
    ));
  };

  return (
    <div className=" relative sticky top-0 z-50 w-full border-b bg-white shadow-sm ">
      <div className="w-full h-[70px]   flex justify-between lg:justify-around items-center px-4 sm:px-6">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            className="w-8 h-8 object-contain"
            src={momo}
            alt="Momos logo"
          />
          <p className="text-[#0C6967] font-bold text-lg">momos</p>
        </div>

        {/* Navigation (desktop) */}
        <div className="hidden lg:flex gap-7 items-center text-[#6B788E] font-medium">
          <NavLink to="/" className="hover:text-[#D95103] transition">
            Home
          </NavLink>
          {user?.role == "admin" && (
            <NavLink to="/admin/" className="hover:text-[#D95103] transition">
              admin
            </NavLink>
          )}

          <NavLink to="/about" className="hover:text-[#D95103] transition">
            About Us
          </NavLink>

          <NavLink to="/service" className="hover:text-[#D95103] transition">
            Our Service
          </NavLink>

          <NavLink to="/menu" className="hover:text-[#D95103] transition">
            Our Menu
          </NavLink>
        </div>

        {/* Social + Contact (desktop) */}
        <div className="hidden lg:flex gap-4 items-center">
          <FaTiktok
            size="20"
            className="cursor-pointer hover:text-[#D95103] transition"
          />

          <FaFacebook
            size="20"
            className="cursor-pointer hover:text-[#D95103] transition"
          />

          <FaInstagramSquare
            size="20"
            className="cursor-pointer hover:text-[#D95103] transition"
          />

          <button
            onClick={() => navigate("/contact")}
            className="ml-3 bg-[#D95103] text-white rounded-full px-5 py-2 text-sm hover:bg-[#b94302] transition"
          >
            Contact Us
          </button>
        </div>

        {/* Cart + User (desktop) + Hamburger (mobile) */}
        <div className="flex items-center gap-2 lg:contents">
          {/* Cart */}
          {user && (
            <div>
              <div
                onClick={() => navigate("/cart")}
                className="relative cursor-pointer p-2 hover:text-[#D95103] transition"
              >
                <FaShoppingCart size="23" />

                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItem}
                </span>
              </div>
            </div>
          )}

          {/* User (desktop) */}
          <div className="hidden lg:block">
            {user ? (
              <div className="flex gap-2 items-center">
                <h1
                  onClick={() => navigate("/profile")}
                  className="rounded-full border px-4 py-2 text-sm cursor-pointer bg-blue-100 text-blue-700 font-medium"
                >
                  {user.fullName.split(" ")[0]}
                </h1>

                <button
                  onClick={handleLogout}
                  className="bg-green-500 text-white rounded-md px-4 py-2 text-sm hover:bg-green-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => navigate("/login")}
                  className="bg-green-500 text-white rounded-md px-4 py-2 text-sm hover:bg-green-600 transition"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/register")}
                  className="bg-red-500 text-white rounded-md px-4 py-2 text-sm hover:bg-red-600 transition"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Hamburger (mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#0C6967] cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes size="22" /> : <FaBars size="22" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden absolute left-0 top-[70px] z-50 w-full border-b bg-white shadow-md px-4 py-4 flex flex-col gap-4">
          <div className="flex top-0 flex-col gap-4 text-[#6B788E] font-medium">
            <NavLink to="/" onClick={closeMenu} className="hover:text-[#D95103] transition">
              Home
            </NavLink>
            {user?.role == "admin" && (
              <NavLink to="/admin/" onClick={closeMenu} className="hover:text-[#D95103] transition">
                admin
              </NavLink>
            )}
            <NavLink to="/about" onClick={closeMenu} className="hover:text-[#D95103] transition">
              About Us
            </NavLink>
            <NavLink to="/service" onClick={closeMenu} className="hover:text-[#D95103] transition">
              Our Service
            </NavLink>
            <NavLink to="/menu" onClick={closeMenu} className="hover:text-[#D95103] transition">
              Our Menu
            </NavLink>
          </div>

          <div className="flex gap-4 items-center">
            <FaTiktok size="20" className="cursor-pointer hover:text-[#D95103] transition" />
            <FaFacebook size="20" className="cursor-pointer hover:text-[#D95103] transition" />
            <FaInstagramSquare size="20" className="cursor-pointer hover:text-[#D95103] transition" />
          </div>

          <button
            onClick={() => {
              closeMenu();
              navigate("/contact");
            }}
            className="bg-[#D95103] rounded-sm  w-30 p-[2px] ml-0 text-white md:rounded-full md: px-5  md:py-2 text-sm hover:bg-[#b94302] transition"
          >
            Contact Us
          </button>

          {user ? (
            <div className="flex gap-2 items-center">
              <h1
                onClick={() => {
                  closeMenu();
                  navigate("/profile");
                }}
                className="rounded-full border px-4 py-2 text-sm cursor-pointer bg-blue-100 text-blue-700 font-medium"
              >
                {user.fullName.split(" ")[0]}
              </h1>

              <button
                onClick={() => {
                  closeMenu();
                  handleLogout();
                }}
                className="bg-green-500 text-white rounded-md px-4 py-2 text-sm hover:bg-green-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => {
                  closeMenu();
                  navigate("/login");
                }}
                className="bg-green-500 text-white rounded-md px-4 py-2 text-sm hover:bg-green-600 transition"
              >
                Login
              </button>

              <button
                onClick={() => {
                  closeMenu();
                  navigate("/register");
                }}
                className="bg-red-500 text-white rounded-md px-4 py-2 text-sm hover:bg-red-600 transition"
              >
                Register
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;