"use client";

import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Budi Santoso",
    company: "PT Maju Bersama",
    avatar: "https://ui-avatars.com/api/?name=Budi+Santoso&background=random",
    rating: 5,
    comment: "Sistem ERP yang dikembangkan Allinodev sangat membantu efisiensi operasional perusahaan kami. Komunikasi tim sangat baik dan hasil memuaskan."
  },
  {
    name: "Siti Rahmawati",
    company: "Kepala SMA Negeri 1",
    avatar: "https://ui-avatars.com/api/?name=Siti+Rahmawati&background=random",
    rating: 5,
    comment: "Aplikasi PPDB online dan e-learning dari Allinodev berjalan sangat lancar meski diakses ribuan siswa bersamaan. Sangat direkomendasikan!"
  },
  {
    name: "Andi Wijaya",
    company: "Nusantara Tour",
    avatar: "https://ui-avatars.com/api/?name=Andi+Wijaya&background=random",
    rating: 5,
    comment: "Sejak menggunakan website travel buatan Allinodev, penjualan paket wisata kami naik drastis. Desainnya sangat premium dan mudah digunakan."
  },
  {
    name: "Ahmad Fauzi",
    company: "Koperasi Sejahtera",
    avatar: "https://ui-avatars.com/api/?name=Ahmad+Fauzi&background=random",
    rating: 4,
    comment: "Digitalisasi koperasi kami berjalan sukses berkat Allinodev. Anggota kini bisa cek saldo dan transaksi langsung dari HP mereka."
  }
];

export function Testimonial() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Testimonial</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Apa Kata <span className="text-gradient">Klien Kami</span></h2>
          <p className="text-muted-foreground text-lg">
            Kepercayaan klien adalah prioritas utama kami. Inilah pengalaman mereka bekerjasama dengan Allinodev.
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative px-4 md:px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {testimonials.map((testi, index) => (
                <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2">
                  <Card className="glass-card border-white/10 bg-white/5 h-full relative">
                    <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5" />
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={18} 
                            className={i < testi.rating ? "text-yellow-500 fill-yellow-500" : "text-muted"} 
                          />
                        ))}
                      </div>
                      
                      <p className="text-foreground/90 text-lg leading-relaxed mb-8 relative z-10">
                        "{testi.comment}"
                      </p>
                      
                      <div className="flex items-center gap-4 mt-auto">
                        <img 
                          src={testi.avatar} 
                          alt={testi.name} 
                          className="w-12 h-12 rounded-full border border-white/10"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-foreground">{testi.name}</h4>
                          <p className="text-xs text-muted-foreground">{testi.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:flex">
              <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 bg-white/5 border-white/10 hover:bg-primary hover:text-white" />
              <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white/5 border-white/10 hover:bg-primary hover:text-white" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
