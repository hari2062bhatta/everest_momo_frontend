import OneProduct from "./OneProduct";
import BRUSHES1 from "../../assets/BRUSHES1.png";

const Main = ({ product, category }) => {
  console.log(product);

  return (
    <div className="flex justify-center items-center mt-10 mb-10 px-4">
      {product?.length > 0 ? (
        <div className="w-full max-w-6xl space-y-10 sm:space-y-16">
          <div className="flex gap-2 sm:gap-3 items-center justify-center text-center">
            <img src={BRUSHES1} alt="" className="w-10 sm:w-auto object-contain" />
            <h1 className="text-2xl sm:text-3xl font-bold text-[#D95103]">
              {category} <span className="text-black">MOMO'S</span>
            </h1>
            <img src={BRUSHES1} alt="" className="w-10 sm:w-auto object-contain" />
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            {product.map((item) => {
              return (
                <div key={item._id}>
                  <OneProduct product={item} />
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center">NO {category} product</div>
      )}
    </div>
  );
};

export default Main;