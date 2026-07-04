import { myProjects } from "../projectsData";
import { motion } from "framer-motion";

export default function ProjectList() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {
                myProjects.map((project) => (
                    <motion.div 
                        key={project.id}
                        whileHover={{ y: -4, borderColor: "#18181b" }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="bg-white border border-zinc-200 p-6 flex flex-col justify-between">
                        <div>
                            {
                                project.image && (
                                    <div className="w-full aspect-video overflow-hidden border-b border-zinc-200 bg-zinc-50">
                                        <img 
                                        src={project.image}
                                        alt={`${project.title} preview`} 
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out scale-100 group-hover:scale-[1.02]"
                                        />
                                    </div>
                                )
                            }
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-zinc-900">{project.title}</h2>
                            <p className="text-sm text-zinc-600 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {
                                        project.technologies.map((tech, index) => (
                                            <span key={index} className="bg-zinc-100 text-zinc-800 text-[11px] font-mono px-2.5 py-0.5 rounded-full">
                                                {tech}
                                            </span>
                                        ))
                                    }
                                </div>
                        </div>
                        <div>
                            <a href={project.livelink} target="_blank" rel="nonreferrer" className="text-xs font-mono uppercase tracking-wider text-zinc-950 underline underline-offset-4 hover:text-zinc-700 block transition-colors">View Live Site</a>
                        </div>
                    </motion.div>
                ))
            }
        </div>
    )
}