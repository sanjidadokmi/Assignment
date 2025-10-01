import Title from "./Title";
import axios from "axios";
import { useEffect, useState } from "react";
import Reveal from "../Animations/Reveal";

type FAQ = {
  question: string;
  answer: string;
};

function Faq() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  useEffect(() => {
    axios
      .get("./faq.json")
      .then((response) => {
        setFaqs(response.data);
      })
      .catch((error) => {
        setError(error.message || "An error occurred while fetching FAQs.");
      });
  }, []);

  const ToggleEvent = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!faqs.length && !error) {
    return <div>Loading...</div>;
  }
  return (
    <>
      <div className="max-w-7xl mx-auto lg:px-24">
        <Title title="Frequently asked questions" />
        <div className="py-[32px] px-[16px] md:py-0 md:px-10  lg:mt-[120px] md:mt-[40px]">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=" border-b mb-[16px] border-[#D4DBE0] lg:pb-8 last:border-b-0 lg:mb-0"
            >
              <button
                className="cursor-pointer w-full flex items-start justify-between lg:mt-8"
                onClick={() => ToggleEvent(index)}
                aria-expanded={activeIndex === index}
              >
                
                <h3 className={`text-[16px] text-left  leading-[24px] mb-[12px] font-[Inter] md:mb-[20px] md:text-[20px] lg:mb-0  lg:text-[28px] font-semibold lg:leading-10 tracking-[-3%] text-[#1B1743] ${activeIndex === index ? 'lg:mb-[20px]' : ''}`}>
                  {faq.question}
                </h3>
                {activeIndex === index ? (
                  <img src="/Arrowup.svg" alt="" className=" w-6 h-6 md:w-8 md:h-8" />
                ) : (
                  <img src="/ArrowDown.svg" alt="" className=" w-6 h-6 md:w-8 md:h-8   " />
                )}
              </button>

              <Reveal index={index} activeIndex={activeIndex}>
                {activeIndex === index && (
                  <p className="text-sm  leading-[20px] mb-[16px] md:mb-6  font-[Inter] md:text-sm lg:text-[18px] lg:leading-[30px] lg:mb-0 text-[#2A2F32] transition-all duration-300 ease-in-out">
                    {faq.answer}
                  </p>
                )}
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Faq;
