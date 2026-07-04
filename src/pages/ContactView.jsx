import { useState } from "react";
import { motion } from "framer-motion";
import { form, p } from "framer-motion/client";

export default function ContactView() {
    const [ name, setName ] = useState("");
    const [ email, setEmail ] = useState("");
    const [ message, setMessage ] = useState("");
    const [ status, setstatus ] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setstatus("SENDING");

        const formData = {
        access_key: "be444a11-01da-4a66-b34f-a8987259a2ce",
        name: name,
        email: email,
        message: message
    };

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const data = await response.json();
        if (data.success) {
            setstatus("SUCCESS");
            setName("");
            setEmail("");
            setMessage("");
        } else {
            setstatus("ERROR");
        }
    } catch (error) {
        setstatus("ERROR");
    }
};
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="py-12 max-w-3xl mx-auto"
        >
            <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-6 font-bold">
                // contact
            </h2>
            {
                status === "SUCCESS" ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-6 bg-zinc-900 text-zinc-100 border border-zinc-800 font-mono text-sm"
                    >
                        Message Sent Successfully: I will get back to you soon!
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">Name*</label>
                            <input 
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your Name"
                            className="w-full bg-white border border-zinc-200 p-3 text-sm focus:outline-none focus:border-zinc-950 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">Email*</label>
                            <input 
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Where can I reach you back?"
                            className="w-full bg-white border border-zinc-200 p-3 text-sm focus:outline-none focus:border-zinc-950 transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">Message</label>
                            <textarea 
                                required
                                rows={5}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Your Words"
                                className="w-full bg-white border border-zinc-200 p-3 text-sm focus:outline-none focus:border-zinc-950 transition-colors resize-none"
                            />
                        </div>
                        {
                            status === "ERROR" && (
                                <p className="text-xs font-mono text-red-600">Check your internet connection and try again.</p>
                            )
                        }
                        <button
                            type="submit"
                            disabled={status === "SENDING"}
                            className="bg-zinc-950 text-white font-mono text-xs uppercase tracking-widest px-6 py-3 hover:bg-zinc-800 disabled:bg-zinc-400 transition-colors duration-200"
                        >
                            {status === "SENDING" ? "Sending... " : "Send message"}
                        </button>
                    </form>
                )
            }
        </motion.div>
    );
}