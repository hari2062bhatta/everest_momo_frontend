import assistant1 from "../../assets/assistant1.png"
import assistant2 from "../../assets/assistant2.png"
import head from "../../assets/head.png"

const OurTeam = () => {
  return (
    <div className="mb-10 px-4">
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Meet The <span className="text-[#D95103]">Team</span>
        </h1>
        <p className="text-[#0C6967] text-sm sm:text-base">
          Our talented team members who delivers only the best results
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-3 w-full sm:w-[96%] mx-auto">
        <img className="w-full max-w-xs sm:max-w-none sm:w-[32%]" src={head} alt="Head chef" />
        <img className="w-full max-w-xs sm:max-w-none sm:w-[32%]" src={assistant1} alt="Assistant 1" />
        <img className="w-full max-w-xs sm:max-w-none sm:w-[32%]" src={assistant2} alt="Assistant 2" />
      </div>
    </div>
  );
};

export default OurTeam;