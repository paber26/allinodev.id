"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

const articles = [
  {
    title: "Kenapa Bisnis Butuh Website Modern di Tahun Ini",
    category: "Business",
    date: "12 Mei 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    excerpt: "Pelajari bagaimana website modern dengan UI/UX yang baik dapat meningkatkan konversi dan kepercayaan pelanggan terhadap brand Anda."
  },
  {
    title: "Manfaat Sistem Koperasi Digital untuk Efisiensi",
    category: "Technology",
    date: "08 Mei 2026",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop",
    excerpt: "Tinggalkan pencatatan manual. Sistem koperasi digital memberikan transparansi dan kemudahan akses bagi pengurus maupun anggota."
  },
  {
    title: "Website Travel yang Meningkatkan Penjualan",
    category: "Case Study",
    date: "02 Mei 2026",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop",
    excerpt: "Strategi desain dan fitur wajib pada website tour & travel yang terbukti ampuh mendatangkan lebih banyak pemesanan online."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } as any }
};

export function Blog() {
  return (
    <section id="blog" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Artikel & Insights</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Berita <span className="text-gradient">Terbaru</span></h2>
            <p className="text-muted-foreground text-lg">
              Tips, trik, dan informasi seputar teknologi web, transformasi digital, dan studi kasus.
            </p>
          </div>
          <div className="hidden md:block">
            <Link href="#" className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group">
              Lihat Semua Artikel
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {articles.map((article, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-300 group overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-[0_15px_30px_-15px_rgba(37,99,235,0.3)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-medium bg-black/60 backdrop-blur-md text-white rounded-full border border-white/10 flex items-center gap-1.5">
                      <Tag size={12} />
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <Calendar size={14} />
                    <span>{article.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    <Link href="#">{article.title}</Link>
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-1">
                    {article.excerpt}
                  </p>
                  
                  <Link href="#" className="flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors mt-auto">
                    Baca Selengkapnya
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-10 text-center md:hidden">
          <Link href="#" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors">
            Lihat Semua Artikel
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
