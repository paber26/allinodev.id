"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Database, LayoutTemplate, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 mix-blend-screen" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[150px] -z-10 mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_80%)] -z-10" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-white/80">Digital Transformation Partner</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              Solusi Website dan <br />
              <span className="text-gradient">Sistem Digital</span> Profesional
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Allinodev membantu bisnis, sekolah, travel, koperasi, dan perusahaan membangun sistem digital modern dengan desain premium dan performa tinggi.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button size="lg" className="h-14 px-8 text-base bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] transition-all group">
                Konsultasi Gratis
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base bg-white/5 border-white/10 hover:bg-white/10 backdrop-blur-sm">
                Lihat Portfolio
              </Button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-3xl font-bold text-foreground">50+</h4>
                <p className="text-sm text-muted-foreground mt-1">Project Selesai</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-foreground">99%</h4>
                <p className="text-sm text-muted-foreground mt-1">Client Puas</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-foreground">24/7</h4>
                <p className="text-sm text-muted-foreground mt-1">Support</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Content (Mockup & Floating Elements) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            {/* Dashboard Mockup */}
            <div className="relative w-full aspect-[4/3] rounded-2xl glass-card overflow-hidden border border-white/10 p-2 z-10 animate-float">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent z-0" />
              <div className="w-full h-full rounded-xl bg-[#0F172A]/80 border border-white/5 overflow-hidden flex flex-col relative z-10">
                {/* Mockup Header */}
                <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-black/20">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                </div>
                {/* Mockup Body Content */}
                <div className="flex-1 p-6 flex gap-4">
                  {/* Sidebar Placeholder */}
                  <div className="w-1/4 h-full rounded-lg bg-white/5 space-y-3 p-3">
                    <div className="h-4 w-full bg-white/10 rounded" />
                    <div className="h-4 w-3/4 bg-white/10 rounded" />
                    <div className="h-4 w-5/6 bg-white/10 rounded" />
                    <div className="h-4 w-full bg-white/10 rounded" />
                  </div>
                  {/* Main Content Placeholder */}
                  <div className="flex-1 h-full space-y-4">
                    <div className="h-24 w-full rounded-lg bg-gradient-to-r from-primary/20 to-indigo-500/20 border border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-32 rounded-lg bg-white/5" />
                      <div className="h-32 rounded-lg bg-white/5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 z-20 glass p-4 rounded-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Code2 className="text-blue-400 w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Clean Code</p>
                <p className="text-xs text-white/60">Arsitektur Modern</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -right-6 z-20 glass p-4 rounded-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <ShieldCheck className="text-green-400 w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Aman & Cepat</p>
                <p className="text-xs text-white/60">Skor Performa 99+</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
