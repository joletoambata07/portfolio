import ProjectList from "../components/ProjectList";
import { motion } from "framer-motion";

export default function ProjectsView() {
    return (
        <motion.div
            initial={{ opacity:0, y: 15 }}
            animate={{opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="py-12 max-w-3xl mx-auto">
                <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-6 font-bold">
                    // projects
                </h2>
            <ProjectList />
        </motion.div>
    );
}