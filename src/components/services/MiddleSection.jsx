import Scan from "../../assets/Scan.png"
import party from "../../assets/party.png"
import photo from "../../assets/service2.png"
const MiddleSection = ({title,style,photos}) => {
  return (
    <div
    className={`flex flex-col items-center justify-center gap-8 md:gap-20 lg:gap-50 mt-10 px-4 ${
      style === "row-reverse" ? "md:flex-row-reverse" : "md:flex-row"
    }`}>
      <div >
        <div className="text-center md:text-left"><img className="w-10 h-10 mx-auto md:mx-0" src={photos} alt={title} />
        <h1 className="font-bold text-2xl my-1">{title}</h1>
        <p className="text-[#6B788E] text-[10px]">
          Lorem ipsum dolor sit amet consectetur. Lectus faucibus<br className="hidden md:block"></br> lorem ac
          adipiscing. Leo odio tincidunt ipsum magna lacus<br className="hidden md:block"></br> viverra tincidunt.
        </p></div>
        <div className="flex items-center justify-center md:justify-start gap-3 bg-[#FFFFFF] shadow-[#FFFFFF] mt-10 text-[#6B788E] text-sm">
            <p><span className="font-bold text-[#0C6967] text-xl sm:text-2xl">Scan the QR code</span> <br></br>You can also check about the service</p>
            <img className="h-20 w-20" src={Scan} alt="QR code" />
        </div>
      </div>
      
      <div>
        <img  className ="w-full max-w-86 h-auto md:h-70 object-contain" src={photo} alt={title} />
      </div>
    </div>
  );
};

export default MiddleSection;