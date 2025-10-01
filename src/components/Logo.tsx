type logoProps ={
    className?: string;
}
const Logo = ({className}: logoProps) => {
  return (
    <>
      <a href="#">
        <img className={className} src="/logo.png" alt="Logo" />
      </a>
    </>
  );
};

export default Logo;
