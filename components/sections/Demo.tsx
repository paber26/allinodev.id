"use client";

import { motion } from "framer-motion";
import { PlayCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const demos = [
  {
    title: "Demo LMS Sekolah",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
    features: ["Manajemen Siswa & Guru", "E-Learning & Tugas", "CBT Ujian Online"]
  },
  {
    title: "Demo Travel Agency",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop",
    features: ["Booking Paket Wisata", "Payment Gateway", "Manajemen Itinerary"]
  },
  {
    title: "Demo Company Profile",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    features: ["Desain Premium Modern", "SEO Optimized", "CMS Terintegrasi"]
  },
  {
    title: "Demo Sistem Koperasi",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    features: ["Simpan Pinjam", "Laporan Keuangan", "Portal Anggota"]
  },
  {
    title: "Demo Dashboard Analytics",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    features: ["Real-time Charts", "Export Data PDF/Excel", "Role-based Access"]
  },
  {
    title: "Demo Tryout Online",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
    features: ["Timer Ujian", "Analisis Nilai", "Bank Soal Dinamis"]
  }
];

export function Demo() {
  return (
    <section id="demo" className="py-24 relative overflow-hidden bg-background/50">
      <div className="absolute top-1/2 left-0 w-full h-[300px] bg-primary/5 blur-[100px] -translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Live Preview</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Katalog <span className="text-gradient">Demo Website</span></h2>
            <p className="text-muted-foreground text-lg">
              Coba langsung berbagai template dan sistem yang telah kami rancang khusus untuk industri Anda.
            </p>
          </div>
          <div className="hidden md:block">
            <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10">
              Lihat Semua Demo
            </Button>
          </div>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 md:-ml-6">
            {demos.map((demo, index) => (
              <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/3">
                <Card className="glass-card border-white/10 overflow-hidden group">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={demo.image} 
                      alt={demo.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                    
                    {/* Play Button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-white backdrop-blur-sm shadow-lg shadow-primary/30 cursor-pointer hover:scale-110 transition-transform">
                        <PlayCircle size={32} />
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">{demo.title}</h3>
                    <ul className="space-y-3 mb-6">
                      {demo.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 size={16} className="text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-white/10 hover:bg-primary text-white border border-white/10 transition-colors">
                      Lihat Demo Interaktif
                    </Button>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-center gap-4 mt-8">
            <CarouselPrevious className="static transform-none bg-white/5 border-white/10 hover:bg-primary hover:text-white" />
            <CarouselNext className="static transform-none bg-white/5 border-white/10 hover:bg-primary hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
