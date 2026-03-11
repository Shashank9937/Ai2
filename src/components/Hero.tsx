import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Terminal } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="relative pt-20 pb-32 flex flex-col items-center justify-center text-center min-h-[90vh]">
            {/* Decorative elements */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-500/10 rounded-full blur-[100px] -z-10"
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-900/30 border border-brand-500/30 text-brand-300 text-sm font-medium mb-8"
            >
                <Sparkles className="w-4 h-4" />
                <span>The New Era of Entrepreneurship</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 max-w-5xl leading-[1.1]"
            >
                Build a Billion-Dollar Startup. <br className="hidden md:block" />
                <span className="text-gradient">Alone.</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12"
            >
                Become a <span className="text-white font-medium">Sovereign Operator</span>. Manage a virtual factory of AI agents to write code, execute marketing, close sales, and scale infrastructure—without hiring a single employee.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 items-center"
            >
                <button className="group relative px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-semibold text-lg transition-all overflow-hidden flex items-center gap-2 shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] hover:shadow-[0_0_60px_-15px_rgba(79,70,229,0.7)]">
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <span className="relative">Deploy Virtual Factory</span>
                    <ArrowRight className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-semibold text-lg transition-all flex items-center gap-2 border border-white/10 hover:border-white/20">
                    <Terminal className="w-5 h-5 text-gray-400" />
                    <span>Read the Blueprint</span>
                </button>
            </motion.div>

            {/* Stats/Proof */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/10 pt-12 max-w-4xl"
            >
                {[
                    { label: "Automation Coverage", value: "99.9%" },
                    { label: "Cognitive Yield", value: "1000x" },
                    { label: "Human Employees", value: "0" },
                    { label: "Deployment Velocity", value: "Minutes" },
                ].map((stat, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <span className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</span>
                        <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider font-medium">{stat.label}</span>
                    </div>
                ))}
            </motion.div>
        </section>
    );
};
