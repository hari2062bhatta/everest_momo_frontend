import Item from "./Item";
import { useState, useEffect } from "react";
import Button from "../Button.jsx"
const ItemSection = ({ error, loading, product }) => {
  const [Items, setItem] = useState([]);
  const getInitial = () => {
    let newProduct = product.filter((item) => item.p_category === "veg");
    setItem(newProduct);
  };
  useEffect(() => {
    getInitial();
  }, [product]);

  const filterItem = (category) => {
    let newProduct = product.filter((item) => item.p_category === category);
    setItem(newProduct);
  };

  return (
    <div className="bg-white px-4 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-extrabold text-[#222222] sm:text-4xl md:text-5xl">
          Our <span className="text-[#D95103]"> Most Popular</span> Recipes
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#6B788E] sm:text-base">
          Browse through a variety of recipes with fresh ingredients selected
          only from the best places.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
        <button
          onClick={() => filterItem("veg")}
          className="rounded-full shadow-2xl border-[#D95103] px-5 py-2 text-sm font-semibold text-black transition duration-300 hover:bg-[#D95103] hover:text-white sm:px-7 sm:py-2.5 sm:text-base"
        >
          Veg
        </button>

        <button
          onClick={() => filterItem("chicken")}
          className="rounded-full  shadow-2xl border-[#D95103] px-5 py-2 text-sm font-semibold text-black] transition duration-300 hover:bg-[#D95103] hover:text-white sm:px-7 sm:py-2.5 sm:text-base"
        >
          Chicken
        </button>

        <button
          onClick={() => filterItem("buff")}
          className="rounded-full  shadow-2xl border-[#D95103] px-5 py-2 text-sm font-semibold text-black transition duration-300 hover:bg-[#D95103] hover:text-white sm:px-7 sm:py-2.5 sm:text-base"
        >
          Buff
        </button>
      </div>

      <div className="mx-auto mt-8 max-w-6xl sm:mt-12">
        <Item error={error} loading={loading} items={Items} />
      </div>
      <Button  buttonName="Explore More Menu" redirect="menu"/>
    </div>
  );
};

export default ItemSection;