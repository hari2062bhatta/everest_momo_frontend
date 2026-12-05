import { TbPlayerPlayFilled } from "react-icons/tb";
import Button from "../Button.jsx"
const VideoSection = ({content1,content2,style,photo}) => {
  return (
    <div className="mt-8">
      <h1 className="text-center text-2xl sm:text-3xl font-bold p-4 sm:p-8 bg-[#F7F9FC]"><span className="text-[#D95103]">We Offer People</span> The Service They Want</h1>
            <div
            className="w-full h-[420px] sm:h-[480px] md:h-[550px] items-start bg-cover bg-center bg-no-repeat flex flex-col"
            style={{ backgroundImage: `url(${photo})`, alignItems:style.item ,justifyContent:style.justify}}
            >
              <div className="px-4 sm:px-0" style={{margin:style.m,marginTop:style.mt,marginLeft:style.ml ,alignItems:style.item}}>
                  <h2 className="mt-24 md:mt-40 text-white text-2xl sm:text-3xl font-bold sm:mr-10">{content1}</h2>
                <p className="text-white text-sm sm:text-base">{content2}</p>
                <div className="flex w-40 justify-center items-center mt-4 ml-0 sm:ml-20 bg-[#0C6967] rounded-[100px]">
                <TbPlayerPlayFilled size="30" className="rounded-full ml-1" color="white"/>
                <button className="text-md w-50 p-2 text-white cursor-pointer rounded-[100px]">Watch The Video</button>
                  
                </div>
              </div>
            </div>

    
    </div>
  );
};

export default VideoSection;