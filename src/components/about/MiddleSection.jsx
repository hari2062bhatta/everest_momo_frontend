import image1 from "../../assets/image1.png"
import smimage1 from "../../assets/smimage1.png"
import smimage2 from "../../assets/smimage2.png"
import smimage3 from "../../assets/smimage3.png"
import image3 from "../../assets/image3.png"
import image2 from "../../assets/image2.png"

const MiddleSection = () => {
  return (
    <div className="px-4 lg:px-0">
      {/* section 1 */}
      <div className="mt-10 lg:mt-20 mb-10 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-0 lg:justify-around">
        <div className="space-y-2 text-center lg:text-left">
          <h1 className="font-bold text-2xl sm:text-3xl">
            Our momos are <span className="text-[#D95103]">made <br className="hidden lg:block"></br>with love</span>
          </h1>
          <p className="text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur. Lectus <br className="hidden lg:block"></br>faucibus lorem
            ac adipiscing. Leo odio tincidunt <br className="hidden lg:block"></br>ipsum magna lacus viverra
            tincidunt. Viverra aliquet <br className="hidden lg:block"></br>sollicitudin eget dapibus.
            Vestibulum velit viverra<br className="hidden lg:block"></br>
            gravida consectetur sed facilisis ut morbi.
          </p>
        </div>
        <div className="relative w-full max-w-sm lg:max-w-none lg:w-[25%] lg:h-96">
          <img className="w-full h-auto lg:w-96 lg:h-86" src={image1} alt="Momos made with love" />
          <img
            className="absolute bottom-0 left-0 w-24 sm:w-32 lg:w-auto lg:left-auto lg:right-63"
            src={smimage1}
            alt=""
          />
        </div>
      </div>

      {/* section 2 */}
      <div className="mt-10 lg:mt-20 mb-10 flex flex-col lg:flex-row-reverse items-center lg:items-start gap-8 lg:gap-0 lg:justify-around">
        <div className="space-y-2 text-center lg:text-left">
          <h1 className="font-bold text-2xl sm:text-3xl">
            Taste the difference with <br className="hidden lg:block"></br><span className="text-[#D95103]">our handcrafted momos</span>
          </h1>
          <p className="text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur. Lectus <br className="hidden lg:block"></br>faucibus lorem
            ac adipiscing. Leo odio tincidunt <br className="hidden lg:block"></br>ipsum magna lacus viverra
            tincidunt. Viverra aliquet <br className="hidden lg:block"></br>sollicitudin eget dapibus.
            Vestibulum velit viverra<br className="hidden lg:block"></br>
            gravida consectetur sed facilisis ut morbi.
          </p>
        </div>
        <div className="relative w-full max-w-sm lg:max-w-none lg:w-[25%] lg:h-105">
          <img className="w-full h-auto lg:w-100 lg:h-86" src={image2} alt="Handcrafted momos" />
          <img
            className="absolute bottom-3 right-0 w-24 sm:w-32 lg:w-auto lg:right-auto lg:left-60"
            src={smimage2}
            alt=""
          />
        </div>
      </div>

      {/* section 3 */}
      <div className="mt-10 lg:mt-20 mb-10 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-0 lg:justify-around">
        <div className="space-y-2 text-center lg:text-left">
          <h1 className="font-bold text-2xl sm:text-3xl">
            Our momos are the <br className="hidden lg:block"></br>perfect <span className="text-[#D95103]">blend of tradition<br className="hidden lg:block"></br> and innovation</span>
          </h1>
          <p className="text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur. Lectus <br className="hidden lg:block"></br>faucibus lorem
            ac adipiscing. Leo odio tincidunt <br className="hidden lg:block"></br>ipsum magna lacus viverra
            tincidunt. Viverra aliquet <br className="hidden lg:block"></br>sollicitudin eget dapibus.
            Vestibulum velit viverra<br className="hidden lg:block"></br>
            gravida consectetur sed facilisis ut morbi.
          </p>
        </div>
        <div className="relative w-full max-w-sm lg:max-w-none lg:w-[25%] lg:h-105">
          <img className="w-full h-auto lg:w-96 lg:h-86" src={image3} alt="Tradition and innovation" />
          <img
            className="absolute bottom-0 left-0 w-24 sm:w-32 lg:w-auto lg:left-auto lg:right-55"
            src={smimage3}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default MiddleSection;