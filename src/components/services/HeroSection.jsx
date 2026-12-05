import photo from "../../assets/service1.png";

const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 lg:gap-20 mt-5 px-4">
      <div className="flex flex-col items-center md:items-start text-center md:text-left justify-center gap-1 mb-0 md:mb-15 md:ml-10">
        <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl font-allura text-[#0C6967]">Our Services</h1>
        <p className="text-[12px] font-light my-2 text-[#6B788E]">KNOWING OUR CUSTOMERS NEEDS</p>
        <p className="font-bold text-lg sm:text-2xl">
          <span className="text-[#D95103]">We're more than just momos.</span>{" "}
          <br className="hidden sm:block" />
          We're a full-service dining experience.
        </p>
      </div>
      <div>
        <img
          className="w-full max-w-64 sm:max-w-80 md:max-w-96 h-auto md:mr-10"
          src={photo}
          alt="hero"
        />
      </div>
    </div>
  );
};

export default HeroSection;