import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:5000";

const OneProduct = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full max-w-72 sm:w-72 text-center">
      <div className="relative flex justify-center">
        <img
          src={`${BASE_URL}/uploads/${product.p_img}`}
          alt={product.p_name}
          className="w-44 h-40 sm:w-52 sm:h-44 object-contain hover:scale-105 transition-transform duration-300"
        />

        <span className="absolute bottom-0 bg-orange-600 text-white text-xs font-medium px-3 py-1 rounded-md">
          Popular
        </span>
      </div>

      <div className="mt-4 px-3">
        <h1 className="text-lg sm:text-xl font-bold text-gray-900">
          {product.p_name}
        </h1>

        <h4 className="text-lg sm:text-xl font-bold text-orange-600 mt-1">
          Rs {product.p_price}
        </h4>

        <div>
          <button
            onClick={() => navigate(`/productdetails/${product._id}`)}
            className="bg-green-400 p-2 text-sm rounded-xl m-1 cursor-pointer"
          >
            See More ...
          </button>
        </div>
        {/* <p className="text-sm text-slate-400 leading-6 mt-3">
          {product.p_description}
        </p> */}
      </div>
    </div>
  );
};

export default OneProduct;