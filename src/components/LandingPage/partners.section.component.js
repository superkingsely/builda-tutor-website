
// NextJS Images
import Image from "next/image";

// Partner Images
import TheDrive from "@/assets/Partners/The_Drive_logo.png";
import Texeptional from "@/assets/Partners/Texeptional_logo.png";
import Harvard from "@/assets/Partners/Havard_logo.png";
import MassaChus from "@/assets/Partners/Massa_logo.png";
import DemoHub from "@/assets/Partners/demohub_logo.png";
import Info from "@/assets/Partners/info_logo.png";
import FootSest from "@/assets/Partners/Footsert_logo.png";
// import footstool from "@/assets/Images/footstool.png";
import exee from "@/assets/Partners/exee.png";
import anavo from "@/assets/Partners/anavo.png";
import eliora from "@/assets/Partners/eliora.png";

const PartnersSectionComponent = () => {
  return (
    <section className="offwhite_bg md:px-20 py-8 remove_z_index w-full">
  <div className="overflow-x-hidden">
    <div className="flex items-center space-x-8 px-4 animate-marquee">
    <div className="flex-shrink-0">
        <Image src={exee} alt="Harvard" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={TheDrive} alt="The Drive" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={Texeptional} alt="Texceptional" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={eliora} alt="Harvard" className="bg-black" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={MassaChus} alt="MIT" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={DemoHub} alt="MIT" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={Info} alt="Eliora School of Design" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={Harvard} alt="Harvard" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={anavo} alt="Harvard" width={150} height={70} />
      </div>
      <div className="flex-shrink-0">
        <Image src={FootSest} alt="IA" width={150} height={20} />
      </div>
     
      {/* <div className="flex-shrink-0">
        <Image src={footstool} alt="Footstool" width={200} height={70} />
      </div> */}
    </div>
  </div>
</section>

  );
};

export default PartnersSectionComponent;
