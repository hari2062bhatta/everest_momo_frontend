import Button from "../Button";
import quality from "../../assets/Quality.png";
import party from "../../assets/Party.png";
import chef from "../../assets/Chef.png";

const OurService = () => {
  return (
    <div className="px-4">
      <div className="mt-10 flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-around">
        <div className="space-y-2 text-center sm:text-left">
          <img className="mx-auto h-12 w-15 sm:mx-0" src={quality} alt="Quality Food" />
          <h1 className="text-xl font-bold text-black">Quality Food</h1>
          <p className="text-sm text-black">
            Only the best food with top quality
            <br className="hidden sm:block" /> products and ingredients
          </p>
        </div>

        <div className="space-y-2 text-center sm:text-left">
          <img className="mx-auto h-12 w-15 sm:mx-0" src={party} alt="Private Party" />
          <h1 className="text-xl font-bold text-black">Private Party</h1>
          <p className="text-sm text-black">
            Get the best food for all your
            <br className="hidden sm:block" /> private parties and gatherings
          </p>
        </div>

        <div className="space-y-2 text-center sm:text-left">
          <img className="mx-auto h-12 w-15 sm:mx-0" src={chef} alt="Catering" />
          <h1 className="text-xl font-bold text-black">Categring</h1>
          <p className="text-sm text-black">
            Get the best food for
            <br className="hidden sm:block" /> any occasions and gatherings
          </p>
        </div>
      </div>

      <Button buttonName="Explore Our Services" redirect="service" />
    </div>
  );
};

export default OurService;