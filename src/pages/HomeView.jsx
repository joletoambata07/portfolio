import Herosection from "../components/HeroSection";
import { motion } from "framer-motion";

export default function HomeView() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15}}
            animate={{ opacity: 1, y: 0}}
            transition={{ duration: 0.4, ease: "easeOut" }}
        >
            <Herosection/>
        </motion.div>
    );
}