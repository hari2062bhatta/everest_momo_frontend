import CEO from "../../assets/CEO.png";
import CEObg from "../../assets/CEObg.png";
import { FaQuoteLeft } from "react-icons/fa";
const CEOExplain = () => {
  return (
    <div className="flex w-full flex-col items-center xl:flex-row xl:items-stretch xl:justify-end h-fit mt-10 mb-10">
      <div
        style={{ backgroundImage: `url(${CEObg})` }}
        className="w-full xl:w-[885px] bg-cover bg-center text-[#FFFFFF] flex flex-col justify-center items-start"
      >.
        <div className="ml-0 sm:ml-10 xl:ml-20 p-5 space-y-2">
          <FaQuoteLeft color="white" size="15" />
          <p className="text-sm sm:text-base">
            Momo is not just about sustenance, it's about bringing <br className="hidden xl:block"></br>people together
            and creating memories. At our<br className="hidden xl:block"></br> restaurant, we strive to create a warm
            and inviting<br className="hidden xl:block"></br> atmosphere where our guests can enjoy delicious <br className="hidden xl:block"></br>momo,
            great company, and unforgettable experiences
          </p>
          <div className="mt-2">
            <h1 className="font-bold text-xl sm:text-2xl">Marcus Schleifer</h1>
            <p className="text-[13px] font-bold">CEO</p>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[440px] px-4 xl:px-0">
        <img className="w-full h-auto xl:h-100 xl:w-110 object-contain" src={CEO} alt="CEO" />
      </div>
    </div>
  );
};

export default CEOExplain;