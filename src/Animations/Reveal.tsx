import { motion } from "motion/react";

type childProps ={
  children: React.ReactNode,
  index: number,
   activeIndex: number | null
}


const Reveal = ({index, activeIndex, children} :  childProps) => {
  return (
    <motion.div
     initial={{ opacity: 1, y: 20 }}
       animate={activeIndex === index ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
     transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
