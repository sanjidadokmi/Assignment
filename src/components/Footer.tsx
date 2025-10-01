import Reveal from "../Animations/Reveal";
import Links from "./Links";
import SocialIcon from "./SocialIcon";
import Logo from "./Logo";
import Title from "./Title";

const Footer = () => {
  return (
    <>
      <Reveal index={0} activeIndex={0}>
        <footer className="w-full flex flex-col  gap-[32px] md:gap-[40px] lg:gap-[80px] px-4 md:px-[40px] ">
          <div className="flex flex-col md:flex-col lg:flex-row gap-[32px] container mx-auto md:gap-[40px] lg:gap-[120px] ">
            <div>
              <Logo className="mb-[28px] "       />
              <SocialIcon />
            </div>
            <div className="flex flex-col gap-[32px] md:flex-row lg:justify-between lg:gap-20 md-gap-10  ">
              <div>
                <Title title="Our Services" className="text-sm mb-[16px] font-semibold leading-6 lg:mb-[24px] md:mb-[16px] " as="h4" />
                <Links links={[
                  { label: "Plumbing", url: "#" },
                  { label: "Drainage", url: "#" },
                  { label: "Bathrooms", url: "#" },
                  { label: "Commercial", url: "#" },
                ]} />
              </div>
              <div>
                <Title title="Useful Links" className="text-sm mb-[16px] font-semibold leading-6 lg:mb-[24px] md:mb-[16px] " as="h4" />
                <Links links={[
                  { label: "Contact Us", url: "#" },
                  { label: "Updates", url: "#" },
                  { label: "About Us", url: "#" },
                  { label: "Rates", url: "#" },
                  { label: "Customer Services", url: "#" },
                  { label: "Updates", url: "#" },
                  { label: "Locations", url: "#" },
                  { label: "Sitemap", url: "#" },
                ]} gridClass=" grid grid-cols-2 gap-x-12 " />
              </div>

            </div>
            <div>
              <Title title="Contact Info" className="text-sm mb-[16px] font-semibold leading-6 lg:mb-[24px] md:mb-[16px] " as="h4" />
              <ul className="flex flex-col gap-4 lg:gap-5">
                 <li className="flex items-center gap-3">
                   <img src="/location.png" alt="" />
                   <a className="font-[600] text-sm leading-6 ">1 Sail Street, London, SE11 6NQ</a>
                 </li>
                 <li className="flex items-center gap-3">
                  <img src="/mail.png" alt="" />
                   <a href="mailto:enquiries@PlumbingPros.com" className="font-[600] text-sm leading-6 ">enquiries@PlumbingPros.com</a>
                   </li>
                 <li className="flex items-center gap-3">
                  <img src="/phone.png" alt="" />
                   <a className="font-[600] text-sm leading-6 ">020 4527 6474</a>
                 </li>
                </ul>


            </div>
          </div>


          <div className="w-full text-center md:text-left mb-8 md:mb-[40px] lg:mb-[60px] mx-auto flex justify-between items-center container text-sm leading-[20px] text-[#2A2F32] flex-col md:flex-row ">
            <p>© Plumbing Pros. All Rights Reserved </p>
            <p>Website by IH Adventure And Creative</p>
          </div>
        </footer>
      </Reveal>
    </>
  );
};

export default Footer;
