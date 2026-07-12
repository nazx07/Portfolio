"use client";

import { motion } from "framer-motion";
import { CandlestickChart, Activity, LineChart, ShieldAlert } from "lucide-react";

export default function Trading() {
  return (
    <section id="trading" className="py-24 relative overflow-hidden text-white bg-zinc-950">
      {/* Decorative dark grid background element if needed, using a unique subtle styling */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-sm font-medium">
              <Activity size={16} /> Market Explorer
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100">
              The Art of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Trading & Finance</span>
            </h2>
            
            <p className="text-lg text-zinc-400 leading-relaxed font-light">
              Beyond bits and bytes, I navigate the financial markets. My journey is built on 
              continuous learning, strict discipline, and robust risk management. 
            </p>
            
            <p className="text-lg text-zinc-400 leading-relaxed font-light">
              I study price action, algorithmic strategies, and market psychology to identify 
              high-probability setups. It's a game of patience and execution.
            </p>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
              <ShieldAlert className="text-amber-500 mt-1 shrink-0" />
              <p className="text-sm text-zinc-500">
                <strong className="text-zinc-300">Disclaimer:</strong> Information shared regarding my trading journey is for educational purposes only. I do not provide financial advice. Trading involves significant risk.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 flex flex-col items-center text-center space-y-4 hover:border-emerald-500/50 transition-colors">
              <div className="p-4 bg-emerald-500/10 rounded-full text-emerald-400">
                <CandlestickChart size={32} />
              </div>
              <h3 className="font-semibold text-zinc-200">Price Action</h3>
              <p className="text-sm text-zinc-500">Reading the footprint of money through raw market data.</p>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-bl from-zinc-900 to-zinc-950 border border-zinc-800 flex flex-col items-center text-center space-y-4 hover:border-cyan-500/50 transition-colors sm:translate-y-8">
              <div className="p-4 bg-cyan-500/10 rounded-full text-cyan-400">
                <LineChart size={32} />
              </div>
              <h3 className="font-semibold text-zinc-200">Risk Management</h3>
              <p className="text-sm text-zinc-500">Capital preservation is the ultimate edge in any market.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
