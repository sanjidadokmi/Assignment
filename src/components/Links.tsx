type LinkProps = {
  links: { label: string; url: string }[],
  gridClass?: string
}

const Links = ({ links, gridClass }: LinkProps) => {

  const defaultClass = "mb-[16px] last:mb-[0px] text-sm leading-5 ";

  return (
    <>
      <ul className={` ${gridClass ? gridClass : ''} `}>
        {
          links?.map((link, index) => (
            <li key={index} style={{ listStyleType: "none" }} className={`${defaultClass}`}><a style={{ fontWeight: "400" }} href={link.url} target="_blank" >{link.label}</a></li>
          ))
        }
      </ul>

    </>
  );
};

export default Links;
