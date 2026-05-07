"use client";

import { motion } from "framer-motion";
import { Plane, GraduationCap, Users, Store, Building2, Landmark, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const industries = [
  {
    icon: Plane,
    title: "Travel & Tour",
    desc: "Sistem reservasi online, manajemen paket wisata, dan integrasi payment gateway untuk memudahkan pelanggan.",
    benefit: "Meningkatkan pemesanan hingga 300% dengan automasi.",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400"
  },
  {
    icon: GraduationCap,
    title: "Sekolah & Kampus",
    desc: "Platform e-learning, PPDB online, dan sistem informasi akademik yang mempermudah manajemen institusi.",
    benefit: "Efisiensi administrasi akademik hingga 80%.",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400"
  },
  {
    icon: Users,
    title: "Koperasi",
    desc: "Digitalisasi simpan pinjam, laporan keuangan real-time, dan portal dashboard khusus anggota.",
    benefit: "Transparansi penuh dan minimisasi human-error.",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400"
  },
  {
    icon: Store,
    title: "UMKM & Retail",
    desc: "Sistem kasir (POS), manajemen inventaris, dan toko online yang terhubung dalam satu dashboard.",
    benefit: "Peningkatan omset dengan perluasan jangkauan pasar online.",
    color: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-400"
  },
  {
    icon: Building2,
    title: "Perusahaan Swasta",
    desc: "Sistem ERP custom, HRIS, dan Company Profile premium untuk meningkatkan citra dan efisiensi perusahaan.",
    benefit: "Meningkatkan produktivitas tim dan profesionalisme.",
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400"
  },
  {
    icon: Landmark,
    title: "Pemerintahan",
    desc: "Sistem e-gov, portal informasi publik, dan aplikasi pelayanan masyarakat dengan standar keamanan tinggi.",
    benefit: "Meningkatkan Indeks Pelayanan Publik dan akuntabilitas.",
    color: "from-red-500/20 to-rose-500/20",
    iconColor: "text-red-400"
  }
];

export function IndustrySolutions() {
  return (
    <section className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Solusi Industri</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Digitalisasi Sesuai <span className="text-gradient">Sektor Anda</span></h2>
          <p className="text-muted-foreground text-lg">
            Kami memahami bahwa setiap industri memiliki tantangan unik. Oleh karena itu, kami menyediakan solusi spesifik yang tepat sasaran.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-white/5 border-white/10 hover:border-white/20 transition-all duration-300 group overflow-hidden relative">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} rounded-bl-full opacity-50 transition-transform duration-500 group-hover:scale-110`} />
                  
                  <CardContent className="p-8 relative z-10 flex flex-col h-full">
                    <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 ${item.iconColor}`}>
                      <Icon size={28} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground mb-6 flex-1">
                      {item.desc}
                    </p>
                    
                    <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
                      <p className="text-sm font-medium text-white/90">
                        <span className="text-primary">Benefit:</span> {item.benefit}
                      </p>
                    </div>
                    
                    <button className="flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-primary/80 transition-colors mt-auto">
                      Pelajari Solusi
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
