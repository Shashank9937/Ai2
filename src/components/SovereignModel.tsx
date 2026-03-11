import { motion } from 'framer-motion';
import { Network, Cpu, Globe, Database, Workflow } from 'lucide-react';

export const SovereignModel = () => {
    const systems = [
        {
            icon: <Network className="w-5 h-5 text-blue-400" />,
            title: "AI Agent Swarms",
            description: "Fractional CMOs, lead developers, and support staff represented as autonomous algorithms."
        },
        {
            icon: <Workflow className="w-5 h-5 text-purple-400" />,
            title: "Automation Workflows",
            description: "The connective tissue (event buses, webhooks) moving data asynchronously between agents."
        },
        {
            icon: <Globe className="w-5 h-5 text-emerald-400" />,
            title: "Cloud Infrastructure",
            description: "Auto-scaling serverless ecosystems providing limitless physical reality for the code."
        },
        {
            icon: <Database className="w-5 h-5 text-orange-400" />,
            title: "Data Pipelines",
            description: "Vector databases of user interactions acting as the continuous memory of the company."
        },
        {
            icon: <Cpu className="w-5 h-5 text-red-400" />,
            title: "Growth Engines",
            description: "Programmatic SEO and dynamic distribution flywheels running 24/7."
        }
    ];

    return (
        <section id="architecture" className="py-24 relative z-10">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-900/20 blur-[100px] rounded-full -z-10 pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                {/* Left Side: Graphic/Diagram */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full lg:w-1/2 relative min-h-[500px]"
                >
                    <div className="absolute inset-0 glass-card rounded-3xl p-8 overflow-hidden bg-card/40">
                        {/* Center Node (Founder) */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                            <motion.div
                                animate={{ boxShadow: ["0 0 20px rgba(99,102,241,0.2)", "0 0 50px rgba(99,102,241,0.6)", "0 0 20px rgba(99,102,241,0.2)"] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="w-24 h-24 rounded-full bg-brand-600 flex items-center justify-center border-4 border-black relative"
                            >
                                <span className="font-bold text-white text-center text-sm leading-tight">
                                    Sovereign<br />Operator
                                </span>
                                <div className="absolute inset-0 rounded-full border border-white/20 animate-ping" style={{ animationDuration: '3s' }} />
                            </motion.div>
                        </div>

                        {/* Orbiting Nodes */}
                        <div className="absolute inset-0 z-10 border border-white/5 rounded-full scale-[0.6] opacity-50 pointer-events-none animate-spin-slow" style={{ animationDuration: '20s' }} />
                        <div className="absolute inset-0 z-10 border border-white/5 rounded-full scale-[0.8] opacity-30 pointer-events-none animate-spin-slow" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

                        {/* Decorative Connections */}
                        {[0, 72, 144, 216, 288].map((degree, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0, opacity: 0 }}
                                whileInView={{ height: '40%', opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                                className="absolute top-1/2 left-1/2 w-0.5 bg-gradient-to-t from-brand-500/50 to-transparent origin-bottom"
                                style={{
                                    transform: `translate(-50%, -100%) rotate(${degree}deg)`,
                                }}
                            />
                        ))}

                        {/* Faint UI Mockup Lines in background */}
                        <div className="absolute top-4 left-4 right-4 h-8 bg-white/5 rounded-md" />
                        <div className="absolute top-16 left-4 right-4 h-32 bg-white/5 rounded-md" />
                        <div className="absolute bottom-4 left-4 right-4 h-16 bg-white/5 rounded-md" />
                    </div>
                </motion.div>

                {/* Right Side: Content */}
                <div className="w-full lg:w-1/2">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-brand-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        The Operating Model
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Manage systems, not people.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gray-400 text-lg mb-12"
                    >
                        The Sovereign Operator does not execute tasks. They allocate cognitive compute. They spend their days defining prompts, setting boundary conditions, reviewing AI dashboards, and injecting creative vision to prevent algorithmic stagnation.
                    </motion.p>

                    <div className="space-y-6">
                        {systems.map((system, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                            >
                                <div className="p-3 glass rounded-lg mt-1 border-white/10 shrink-0">
                                    {system.icon}
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold mb-1 text-white">{system.title}</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">{system.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
