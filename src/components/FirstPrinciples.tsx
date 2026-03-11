import { motion } from 'framer-motion';
import { Users, Bot, Zap, TrendingUp } from 'lucide-react';

export const FirstPrinciples = () => {
    const principles = [
        {
            icon: <Users className="w-6 h-6 text-red-400" />,
            title: "The Old Model is Dead",
            description: "Traditional startups scale by adding human capital. More people = organizational bloat, middle management, and communication overhead. Linear scaling is fundamentally broken."
        },
        {
            icon: <Zap className="w-6 h-6 text-yellow-400" />,
            title: "Zero Marginal Cost IQ",
            description: "AI collapses the cost of intelligence. You can now spin up thousands of specialized cognitive instances simultaneously. The bottleneck shifts from execution to decision-making."
        },
        {
            icon: <Bot className="w-6 h-6 text-brand-400" />,
            title: "The One-Person Unicorn",
            description: "Enabled by ubiquitous LLMs, serverless infrastructure, and API ecosystems, a single founder can orchestrate output previously requiring a 500-person corporation."
        },
        {
            icon: <TrendingUp className="w-6 h-6 text-green-400" />,
            title: "Agentic Architecture",
            description: "Asynchronous, highly parallelized, and completely deterministic. Agents do not sleep, do not burn out, and iteratively improve at the speed of compute."
        }
    ];

    return (
        <section id="principles" className="py-24 relative border-t border-white/5 bg-gradient-to-b from-transparent to-brand-950/20">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-brand-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                >
                    First Principles
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-6"
                >
                    Why the rules have changed.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-gray-400 text-lg md:text-xl"
                >
                    Deconstructing the fundamental economic shifts that make the <span className="text-white font-medium">Leveraged Founder</span> the most powerful entity in modern business.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {principles.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                        className="glass-card p-8 rounded-2xl group hover:border-brand-500/30 transition-all duration-300 relative overflow-hidden"
                    >
                        {/* Hover Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                            <div className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-xl mb-6 border border-white/10 group-hover:bg-white/10 transition-colors">
                                {p.icon}
                            </div>
                            <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
                            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {p.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
