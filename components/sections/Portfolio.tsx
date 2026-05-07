"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = ["Semua", "Travel", "Sekolah", "Dashboard", "Company", "SaaS"];

const portfolios = [
  {
    id: 1,
    title: "Sistem Informasi Manajemen Sekolah Terpadu",
    category: "Sekolah",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
    tech: ["Next.js", "PostgreSQL", "Tailwind"],
    desc: "Platform manajemen akademik, PPDB online, dan e-learning terintegrasi untuk SMA Negeri."
  },
  {
    id: 2,
    title: "Nusantara Tour & Travel Portal",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop",
    tech: ["React", "Node.js", "MongoDB"],
    desc: "Sistem booking paket wisata interaktif dengan payment gateway terintegrasi."
  },
  {
    id: 3,
    title: "Corporate Dashboard Analytics",
    category: "Dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    tech: ["Vue.js", "Laravel", "MySQL"],
    desc: "Visualisasi data performa penjualan dan monitoring inventaris real-time."
  },
  {
    id: 4,
    title: "Global Tech Company Profile",
    category: "Company",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    tech: ["Next.js", "Framer Motion"],
    desc: "Website company profile dengan animasi modern dan performa SEO tinggi."
  },
  {
    id: 5,
    title: "Fintech SaaS Platform",
    category: "SaaS",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tech: ["React", "Express", "PostgreSQL"],
    desc: "Aplikasi manajemen keuangan berbasis cloud untuk UMKM."
  },
  {
    id: 6,
    title: "E-Learning Management System",
    category: "Sekolah",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    tech: ["Laravel", "Vue.js"],
    desc: "Platform ujian online dan materi belajar dengan pengawasan real-time."
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredPortfolios = activeCategory === "Semua" 
    ? portfolios 
    : portfolios.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Karya Kami</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Portfolio <span className="text-gradient">Terbaik</span></h2>
          <p className="text-muted-foreground text-lg">
            Jelajahi berbagai proyek digital yang telah kami kembangkan untuk klien dari berbagai industri.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredPortfolios.map((portfolio) => (
              <motion.div
                key={portfolio.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group overflow-hidden bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_15px_40px_-15px_rgba(37,99,235,0.3)]">
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={portfolio.image} 
                      alt={portfolio.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                      <Button size="icon" variant="secondary" className="rounded-full w-12 h-12 bg-white/20 hover:bg-primary text-white border-none">
                        <ExternalLink size={20} />
                      </Button>
                      <Button size="icon" variant="secondary" className="rounded-full w-12 h-12 bg-white/20 hover:bg-primary text-white border-none">
                        <ArrowRight size={20} />
                      </Button>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-medium bg-black/60 backdrop-blur-md text-white rounded-full border border-white/10">
                        {portfolio.category}
                      </span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {portfolio.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                      {portfolio.desc}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {portfolio.tech.map((t, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-muted-foreground border border-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="text-center mt-16">
          <Button variant="outline" size="lg" className="border-white/10 bg-white/5 hover:bg-white/10 text-foreground">
            Lihat Semua Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
