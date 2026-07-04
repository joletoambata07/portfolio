import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GlassLoader({ onComplete }) {
    const textSequence = ["", "J", "JA"];
    const [ currentIndex, setCurrentIndex ] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => {
                if (prevIndex < textSequence.length + 1) {
                    return prevIndex + 1;
                } else {
                    clearInterval(interval);
                    return prevIndex;
                }
            });
        }, 800);
        const exitTimeout = setTimeout(() => {
            if (onComplete) onComplete();
        }, 2800);
        return () => {
            clearInterval(interval);
            clearTimeout(exitTimeout);
        };
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{
                opacity: 0,
                y: "-100vh",
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 backdrop-blur-xl"
        >
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="px-12 py-8 rounded-2xl bg-white/5 border border-white/10 shadow-2xl backdrop-blur-md flex flex-col items-center justify-center min-w-50"
            >
                <div className="h-20 flex items-center justify-center select-none">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={currentIndex}
                            style={{ fontFamily: "'Great Vibes', cursive" }}
                            className="text-6xl md:text-7xl text-white tracking-wide font-normal block"
                            initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, scale: 1.1, filter: "blur(4px)" }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        >{textSequence[currentIndex] || " "}</motion.span>
                    </AnimatePresence>
                </div>
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "40px", opacity: 0.4 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="h-px bg-white mt-2"
                />
            </motion.div>
        </motion.div>
    )
}