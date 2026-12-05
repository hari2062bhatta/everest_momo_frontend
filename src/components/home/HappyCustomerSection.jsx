import customer from "../../assets/customer.png";

const HappyCustomerSection = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center mt-20 px-4 gap-10 md:gap-16 lg:gap-40">
      <div className="flex flex-col space-y-1 items-center md:items-start justify-center text-center md:text-left lg:ml-30 mt-10">
        <h1 className="font-bold text-3xl sm:text-4xl">
          200+ <span className="text-[#D95103]">Happy Customers</span>
        </h1>
        <p className="text-[#0C6967] font-bold">What our customers say about us</p>
        <p className="mt-2 italic max-w-md">
          “Only the best momo you can find in <br className="hidden md:block" />
          the market. Different Varieties of momo to choose
          <br className="hidden md:block" /> from. Will be visiting again soon”
        </p>
        <h2 className="text-2xl font-bold text-black">Livia Dias</h2>
      </div>
      <div className="w-full max-w-[300px] h-auto md:h-[250px]">
        <img src={customer} alt="Happy customer" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

export default HappyCustomerSection;