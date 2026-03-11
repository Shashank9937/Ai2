import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col font-sans relative overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-900/30 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0 border-white/5 py-4 px-6 md:px-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="p-2 bg-brand-600/20 rounded-lg border border-brand-500/30">
              <Layers className="w-5 h-5 text-brand-400" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Sovereign<span className="text-brand-400">OS</span>
            </span>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex gap-8 text-sm font-medium text-gray-300"
          >
            <a href="#principles" className="hover:text-white transition-colors">Principles</a>
            <a href="#architecture" className="hover:text-white transition-colors">Architecture</a>
            <a href="#factory" className="hover:text-white transition-colors">Virtual Factory</a>
            <a href="#stack" className="hover:text-white transition-colors">The Stack</a>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium text-sm transition-all shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)]"
          >
            Deploy System
          </motion.button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow z-10 pt-24 pb-16 px-6 md:px-12 w-full max-w-7xl mx-auto">
        {children}
      </main>

      {/* Footer */}
      <footer className="z-10 border-t border-white/10 glass mt-auto py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-gray-400" />
            <span className="font-display font-bold text-gray-400">SovereignOS</span>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} The Leveraged Founder. Architecture for the AI Era.
          </p>
          <div className="flex gap-4">
            <span className="text-xs text-brand-400 bg-brand-900/50 px-3 py-1 rounded-full border border-brand-500/20">
              System Status: Operational
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
