import React from 'react'
import { Layout } from './components/Layout'
import { Hero } from './components/Hero'
import { FirstPrinciples } from './components/FirstPrinciples'
import { SovereignModel } from './components/SovereignModel'
import { LeverageStack } from './components/LeverageStack'
import { VirtualFactory } from './components/VirtualFactory'

function App() {
  return (
    <Layout>
      <Hero />
      <FirstPrinciples />
      <SovereignModel />
      <LeverageStack />
      <VirtualFactory />

      {/* Final CTA Section */}
      <section className="py-32 relative border-t border-white/5">
        <div className="absolute inset-0 bg-brand-900/10 blur-[100px] z-0 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10 glass-card p-12 rounded-3xl border border-white/10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to become a <span className="text-brand-400">Sovereign Operator</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            The era of the one-person unicorn is here. Join the waitlist to access the full Leveraged Founder Operating System.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-4 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 w-full sm:w-80 transition-colors"
            />
            <button className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-semibold text-lg transition-all w-full sm:w-auto shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)]">
              Join the Vanguard
            </button>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default App
