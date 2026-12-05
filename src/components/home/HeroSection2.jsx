import Button from "../Button";
import img from "../../assets/pngwing1.png";
import bgImg from "../../assets/background1.png";

const HeroSection2 = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between mt-20 gap-10 px-4 sm:px-8 lg:px-16 lg:mr-30">
      <div
        className="relative h-[280px] sm:h-[350px] w-full md:w-[45%] bg-no-repeat bg-bottom bg-contain"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <img
          className="absolute bottom-0 left-1/2 h-64 w-48 sm:h-95 sm:w-70 -translate-x-1/2 object-contain"
          src={img}
          alt="Happy customer"
        />
      </div>

      <div className="w-full md:w-[50%] text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl font-bold text-black">
          Why Customers <span className="text-[#D95103]">Love Us</span>
        </h1>

        <p className="mt-5 mb-4 leading-7 text-[#6B788E]">
          Lorem ipsum dolor sit amet consectetur. Sed diam dolor vivamus nibh
          fermentum vulputate tortor. Egestas facilisi luctus turpis arcu
          dignissim. Amet neque enim etiam purus id. Tortor sit orci blandit
          cursus turpis.
        </p>

        <Button buttonName="Explore Our Story" />
      </div>
    </div>
  );
};

export default HeroSection2;