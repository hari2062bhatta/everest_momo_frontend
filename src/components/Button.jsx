import { FaLongArrowAltRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Button = ({ buttonName, colorName, redirect }) => {
  const navigate = useNavigate();
  return (
    <div className="mt-6 sm:mt-8 flex flex-col items-center justify-center px-4">
      <button
        onClick={() => navigate(`/${redirect}`)}
        style={colorName ? { backgroundColor: colorName } : undefined}
        className="flex items-center justify-center gap-2 sm:gap-2.5 text-sm sm:text-base text-white px-5 py-3 sm:p-[14px] cursor-pointer bg-[#0C6967] rounded-[100px]"
      >
        {buttonName}
        <FaLongArrowAltRight />
      </button>
    </div>
  );
};

export default Button;