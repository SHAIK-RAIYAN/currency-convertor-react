import { motion } from "framer-motion";
import { LampContainer } from './ui/lamp';

function Title() {
  return (
    <LampContainer>
      <motion.h2
        initial={{ opacity: 0.5 }}
        whileInView={{ opacity: 1}}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-4xl md:text-6xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
        Currency Convertor
      </motion.h2>
    </LampContainer>
  );
}

export default Title;
