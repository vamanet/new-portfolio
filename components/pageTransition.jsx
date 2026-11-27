"use client"
import { AnimatePresence,motion } from "framer-motion";
import { usePathname } from "next/navigation";
const PageTransition = ({children}) => {
    const pathname = usePathname();
  return (
    <AnimatePresence>
        <div key={pathname}>
            <motion.div 
            initial={{opacity: 1}} 
            animate={{opacity:0, transition:{delay:1, duration:0.4, ease:"easeInOut"},
            }}
            className="fixed inset-x-0 top-0 h-screen bg-primary pointer-events-none"

            />
        {children}
        </div>
    </AnimatePresence>
  )
}

export default PageTransition