import about from "../../assets/about1.png"
const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:justify-around gap-6 md:gap-0 m-4 sm:m-10">
      <div className="flex flex-col items-center md:items-start text-center md:text-left justify-center ml-0 md:ml-10 mr-0 lg:mr-40">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl my-4 md:my-8 font-bold font-allura text-[#0C6967]">
          About Us
        </h1>
        <p className="text-[12px] font-light my-2 text-[#6B788E]">WE PRIDE OURSELF ON</p>
        <p className="font-bold text-lg sm:text-2xl">
          <span className=" text-[#D95103] ">Our authentic momo recipes</span>
          <br className="hidden sm:block"></br> passed down through<br className="hidden sm:block"></br> generations
        </p>
      </div>
      <div className="w-full max-w-64 sm:max-w-80 md:max-w-96 md:mr-10 lg:mr-20">
        <img className="w-full h-auto" src={about} alt="about" />
      </div>
    </div>
  );
};

export default HeroSection;