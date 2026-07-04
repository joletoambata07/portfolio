import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AnimatedInitials() {
    const textSequence = ["", "J", "JA"];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % textSequence.length);
    }, 1200);
    return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-20 flex items-center justify-start select-none">
            <AnimatePresence mode="wait">
            <motion.span
                key={currentIndex}
                style={{ fontFamily: "'Great Vibes', cursive" }}
                className="text-5xl md:text-6xl text-white tracking-wide font-normal block pt-2"
                initial={{ opacity: 0, y: 6, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                    {textSequence[currentIndex] || " "}
        </motion.span>
        </AnimatePresence>
    </div>
    );
}