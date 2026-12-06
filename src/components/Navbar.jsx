import { FaInstagramSquare, FaFacebook, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { useNavigate, NavLink } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { authContext } from "../context/AuthProvider";
import { cartContext } from "../context/CartProvider";
import toast from "react-hot-toast";
import momo from "../assets/momo.png";

const Navbar = () => {
  const { cart, getCart } = useContext(cartContext);
  const { user, logout } = useContext(authContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (user) getCart();
  }, [user]);

  const totalItem = cart.reduce((total, item) => total + item.qty, 0);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <p className="font-semibold">Are you sure you want to logout?</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              await logout();
              toast.success("Logout successful");
              navigate("/");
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

  // phone menu link style
  const mobileLink = ({ isActive }) =>
    `block border-b py-3 text-base font-medium ${
      isActive ? "text-[#D95103]" : "text-[#6B788E]"
    }`;

  return (
    <div className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="w-full h-[70px] flex justify-between lg:justify-around items-center px-4 sm:px-6">

        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <img className="w-8 h-8 object-contain" src={momo} alt="Momos logo" />
          <p className="text-[#0C6967] font-bold text-lg">momos</p>
        </div>

        {/* Navigation (desktop) */}
        <div className="hidden lg:flex gap-7 items-center text-[#6B788E] font-medium">
          <NavLink to="/" className="hover:text-[#D95103] transition">Home</NavLink>
          {user?.role == "admin" && (
            <NavLink to="/admin/" className="hover:text-[#D95103] transition">admin</NavLink>
          )}
          <NavLink to="/about" className="hover:text-[#D95103] transition">About Us</NavLink>
          <NavLink to="/service" className="hover:text-[#D95103] transition">Our Service</NavLink>
          <NavLink to="/menu" className="hover:text-[#D95103] transition">Our Menu</NavLink>
        </div>

        {/* Social + Contact (desktop) */}
        <div className="hidden lg:flex gap-4 items-center">
          <FaTiktok size="20" className="cursor-pointer hover:text-[#D95103] transition" />
          <FaFacebook size="20" className="cursor-pointer hover:text-[#D95103] transition" />
          <FaInstagramSquare size="20" className="cursor-pointer hover:text-[#D95103] transition" />
          <button
            onClick={() => navigate("/contact")}
            className="ml-3 bg-[#D95103] text-white rounded-full px-5 py-2 text-sm hover:bg-[#b94302] transition"
          >
            Contact Us
          </button>
        </div>

        {/* Cart + User (desktop) + Hamburger (mobile) */}
        <div className="flex items-center gap-2 lg:contents">
          {user && (
            <div
              onClick={() => navigate("/cart")}
              className="relative cursor-pointer p-2 hover:text-[#D95103] transition"
            >
              <FaShoppingCart size="23" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItem}
              </span>
            </div>
          )}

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

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#0C6967] cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes size="22" /> : <FaBars size="22" />}
          </button>
        </div>
      </div>

      {/* Mobile menu (simple) */}
      {menuOpen && (
        <div className="lg:hidden absolute left-0 top-[70px] w-full max-h-[calc(100vh-70px)] overflow-y-auto border-b bg-white px-5 pb-5 shadow-md">

          {/* Links */}
          <nav>
            <NavLink to="/" onClick={closeMenu} className={mobileLink}>Home</NavLink>
            {user?.role == "admin" && (
              <NavLink to="/admin/" onClick={closeMenu} className={mobileLink}>Admin</NavLink>
            )}
            <NavLink to="/about" onClick={closeMenu} className={mobileLink}>About Us</NavLink>
            <NavLink to="/service" onClick={closeMenu} className={mobileLink}>Our Service</NavLink>
            <NavLink to="/menu" onClick={closeMenu} className={mobileLink}>Our Menu</NavLink>
            <NavLink to="/contact" onClick={closeMenu} className={mobileLink}>Contact Us</NavLink>
          </nav>

          {/* Account buttons */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {user ? (
              <>
                <button
                  onClick={() => {
                    closeMenu();
                    navigate("/profile");
                  }}
                  className="rounded-lg border border-[#D95103] py-2 text-sm font-medium text-[#D95103]"
                >
                  {user.fullName.split(" ")[0]}
                </button>
                <button
                  onClick={() => {
                    closeMenu();
                    handleLogout();
                  }}
                  className="rounded-lg bg-[#D95103] py-2 text-sm font-medium text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    closeMenu();
                    navigate("/login");
                  }}
                  className="rounded-lg border border-[#D95103] py-2 text-sm font-medium text-[#D95103]"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    closeMenu();
                    navigate("/register");
                  }}
                  className="rounded-lg bg-[#D95103] py-2 text-sm font-medium text-white"
                >
                  Register
                </button>
              </>
            )}
          </div>

          {/* Social icons */}
          <div className="mt-5 flex justify-center gap-6 text-[#6B788E]">
            <FaTiktok size="20" />
            <FaFacebook size="20" />
            <FaInstagramSquare size="20" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;