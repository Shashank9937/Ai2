import { motion } from 'framer-motion';
import { ArrowRight, Lightbulb, Code2, Rocket, LineChart } from 'lucide-react';

export const VirtualFactory = () => {
    const steps = [
        {
            icon: <Lightbulb className="w-6 h-6 text-yellow-400" />,
            title: "Idea Discovery Pipeline",
            desc: "NLP agents scrape G2 reviews & Reddit to find highly-irritating SaaS workflows ripe for disruption.",
        },
        {
            icon: <Code2 className="w-6 h-6 text-brand-400" />,
            title: "Product Development",
            desc: "SWE-Agents ingest the PRD, write full-stack code, run tests, and commit to GitHub autonomously.",
        },
        {
            icon: <Rocket className="w-6 h-6 text-red-400" />,
            title: "Distribution & Growth",
            desc: "Marketing agents generate 50+ SEO pages and social assets, launching programmatic campaigns.",
        },
        {
            icon: <LineChart className="w-6 h-6 text-emerald-400" />,
            title: "Feedback & Iteration",
            desc: "Data agents analyze usage telemetry and churn risks, feeding insights back to the Planner Agent.",
        }
    ];

    return (
        <section id="factory" className="py-24 relative">
            <div className="max-w-6xl mx-auto text-center mb-16 px-4">
                <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-brand-400 font-semibold tracking-wider uppercase text-sm mb-4 block"
                >
                    The Engine
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-6"
                >
                    The Virtual Factory
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto"
                >
                    Converting market friction into recurring revenue without human intervention.
                </motion.p>
            </div>

            <div className="max-w-5xl mx-auto relative px-4">
                {/* Connection Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-500/30 to-transparent -translate-y-1/2 z-0" />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="relative"
                        >
                            <div className="glass-card p-6 rounded-2xl h-full border border-white/5 hover:border-brand-500/50 transition-all duration-300 transform hover:-translate-y-2 group bg-card/80">
                                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-brand-900 border-2 border-brand-500 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] z-20">
                                    {i + 1}
                                </div>

                                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {step.icon}
                                </div>

                                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>

                            {/* Arrow linking to next step (Desktop) */}
                            {i < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 -translate-y-1/2 text-brand-500/50">
                                    <ArrowRight className="w-6 h-6 animate-pulse" />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
