import { motion } from 'framer-motion';
import { Layers, GitBranch, TerminalSquare, Rss, Cloud, Brain } from 'lucide-react';

export const LeverageStack = () => {
    const stack = [
        { id: 1, name: "AI Intelligence", desc: "Foundation Models (GPT-4, Claude 3.5). The raw compute core.", icon: <Brain className="w-5 h-5" /> },
        { id: 2, name: "Agent Orchestration", desc: "LangChain/AutoGen giving memory & planning to models.", icon: <GitBranch className="w-5 h-5" /> },
        { id: 3, name: "Automation Infrastructure", desc: "Custom event-driven functions uniting disparate systems.", icon: <TerminalSquare className="w-5 h-5" /> },
        { id: 4, name: "APIs & Integrations", desc: "Stripe, Twilio, Resend. The hands of the system.", icon: <Layers className="w-5 h-5" /> },
        { id: 5, name: "Cloud Infrastructure", desc: "Vercel, AWS. Auto-scaling reality for the code.", icon: <Cloud className="w-5 h-5" /> },
        { id: 6, name: "Distribution Systems", desc: "Programmatic SEO, organic & paid social algorithms.", icon: <Rss className="w-5 h-5" /> },
    ];

    return (
        <section id="stack" className="py-24 relative border-t border-white/5 bg-[var(--background)]">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
                <div className="w-full md:w-1/2">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-brand-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                    >
                        The Leverage Stack
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        The 6 Layers of Scale.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gray-400 text-lg mb-8"
                    >
                        This architecture defines a new paradigm of company building. By stacking these primitives, a solo founder controls the output of an entire enterprise.
                    </motion.p>
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    {stack.map((layer, index) => (
                        <motion.div
                            key={layer.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                            className="group flex gap-4 p-4 rounded-xl border border-white/10 glass-card items-center relative overflow-hidden"
                            style={{ zIndex: 10 - index }}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-r ${index % 2 === 0 ? 'from-brand-600/10' : 'from-indigo-600/10'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />

                            <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-white/5 rounded-lg border border-white/10 group-hover:text-brand-400 transition-colors">
                                {layer.icon}
                            </div>
                            <div>
                                <h4 className="font-semibold text-white tracking-wide">
                                    Layer {layer.id}: {layer.name}
                                </h4>
                                <p className="text-gray-400 text-sm mt-1">{layer.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
