
import momo1 from "../../assets/momo1.png";
import hero1 from "../../assets/hero1.png";
import Button from "../Button.jsx";

const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row justify-end relative overflow-hidden">

      <div className="items-center mx-auto mt-10 md:mt-20 space-y-1.5 md:mr-100 text-center md:text-left">

        <p className="text-[#6B788E] text-xs md:text-sm font-semibold tracking-[4px]">
          RESTAURANT
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          The <span className="text-[#D95103]">#One</span>
        </h1>

        <h1 className="text-4xl md:text-6xl font-bold">
          Momo <span className="text-[#D95103] tex-sm">Restaurant</span>
        </h1>

        <p className="text-[#6B788E] text-sm md:text-base">
          More than{" "}
          <span className="text-[#D95103] font-semibold">
            20+ Varieties
          </span>{" "}
          of momo available for you
        </p>

        <div className="md:mr-70 flex justify-center md:justify-start">
          <Button buttonName="Explore Food Menu" redirect="menu" />
        </div>
      </div>

      <div className="flex relative mr-13 h-fit bottom-0 md:bottom-10  md:mr-0  justify-center mt-6 md:mt-0">

        <div className="w-full  h-[300px] md:h-[510px]">
          <img
            className="w-full h-full object-contain"
            src={hero1}
            alt="Momo restaurant hero"
          />
        </div>

        <div className="w-36 h-32  md:w-80 md:h-65 absolute right-8 md:right-30 top-20 md:top-30 rounded-2xl overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={momo1}
            alt="Delicious momo"
          />
        </div>

      </div>
    </div>
  );
};

export default HeroSection;
