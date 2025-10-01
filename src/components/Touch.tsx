import { ArrowRight } from "lucide-react";
import Reveal from "../Animations/Reveal";

const Touch = () => {
  return (
    <>
      <Reveal index={0} activeIndex={0}>
        <div className=" mx-4 md:mx-10 lg:mx-[120px] ">
          <div className="flex container mx-auto flex-col items-center justify-center gap-4 md:gap-[24px] lg:gap-8  text-center bg-[#0058FF] text-white rounded-3xl py-4 md:py-10 lg:py-20 px-4 md:px-6 lg:px-16">
            <h2 className=" text-2xl lg:text-5xl md:text-[32px] ">Get In Touch</h2>
            <p className="  max-w-[326px] text-sm lg:text-lg lg:max-w-[1000px] md:max-w-[608px] leading-5 lg:leading-[30px] md:leading-5 ">
              Contact us now to enquire our plumbing services, whether you have
              a commercial project that requires support, or a domestic plumbing
              task that needs the attention of a trusted professional.
            </p>
            <a href="" className=" flex items-center gap-2 bg-white rounded-[8px] py-2.5 px-5  md:px-6 transition hover:scale-105">
              <span className="text-[#0058FF] tracking-[-1%] text-sm leading-5 md:text-base md:leading-[30px] ">Book a Professional Plumber</span>
              <ArrowRight color="#0058FF" size={20} strokeWidth={3} />
            </a>
          </div>
        </div>
      </Reveal>
    </>
  );
};

export default Touch;
