"use client"

import { usePathname } from "next/navigation";
import { AnimatePresence,motion } from "framer-motion";
import Stairs from "./Stairs"

const StairTransition = () => {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <div key={pathname}>
        <div className="fixed inset-0 pointer-events-none z-10 flex">
         <Stairs />
        </div>
        <motion.div 
          className="fixed inset-x-0 top-0 h-screen bg-primary pointer-events-none"
          initial={{opacity:1}}
          animate={{
            opacity:0,
            transition:{delay:1,duration:0.4, ease:"easeInOut"},
          }}
        />

      </div>
    </AnimatePresence>
  );
};

export default StairTransition