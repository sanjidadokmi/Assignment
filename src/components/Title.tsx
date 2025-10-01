type TitleProps ={
    title: string,
    className?: string,
    as?:  "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}

const Title = ({title, className, as}: TitleProps) => {

  const defaultStyles = "text-2xl mt-8 leading-[32px] py-[32px] px-[16px] lg:text-5xl lg:mt-[120px] md:mt-[40px] font-[Inter] font-bold text-center   text-[#1B1743] tracking-[-3%] md:text-[32px]  md:mb-[40px] md:py-0"

  const Tag = as || "h1";

  return <Tag className={`${className ? className : defaultStyles}`}>{title}</Tag>;
};

export default Title;
