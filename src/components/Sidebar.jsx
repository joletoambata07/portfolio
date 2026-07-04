import AnimatedInitials from "./AnimatedInitials";

export default function Sidebar() {
    return (
        <aside className="w-full md:w-64 bg-zinc-950 text-zinc-50 flex flex-col justify-between p-6 md:h-screen md:fixed md:top-0 md:left-0 border-r border-zinc-800 z-30">
            <div className="space-y-8">
                <div>
                    <AnimatedInitials />
                    <h2 className="font-mono text-sm uppercase tracking-widest text-zinc-400 font-bold">Developer</h2>
                    <h1 className="text-xl font-extrabold tracking-tight text-white mt-1">Joleto Ambata</h1>
                    <p className="text-[11px] font-mono text-zinc-500 mt-1">Bachelor of Science in Information Systems</p>
            </div>
            <nav className="flex flex-row md:flex-col gap-4 font-mono text-xs uppercase tracking-wider">
                <a href="#home" className="text-zinc-400 hover:text-white active:text-white focus:text-white transition-colors">// home</a>
                <a href="#projects" className="text-zinc-400 hover:text-white active:text-white focus:text-white transition-colors">// projects</a>
                <a href="#contact" className="text-zinc-400 hover:text-white active:text-white focus:text-white transition-colors">// contact</a>
            </nav>
            </div>
            <div className="hidden md:block border-t border-zinc-800 pt-4">
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2">Find Me</p>
                <div className="flex flex-col gap-1.5 font-mono text-xs text-zinc-400"> 
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub ↗</a>
                </div>
            </div>
        </aside>
    );
}