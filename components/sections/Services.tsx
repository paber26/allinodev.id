"use client";

import { motion } from "framer-motion";
import { 
  Globe, GraduationCap, BookOpen, Plane, 
  Users, Activity, Building, LayoutTemplate, 
  Wrench, Cloud
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  { icon: Globe, title: "Website Company Profile", desc: "Tingkatkan kredibilitas bisnis Anda dengan website profesional dan responsif." },
  { icon: GraduationCap, title: "Sistem Informasi Sekolah", desc: "Digitalisasi manajemen sekolah mulai dari PPDB, akademik, hingga keuangan." },
  { icon: BookOpen, title: "LMS / E-Learning", desc: "Platform pembelajaran online interaktif untuk sekolah dan korporasi." },
  { icon: Plane, title: "Website Travel & Tour", desc: "Sistem booking dan manajemen paket wisata yang mudah digunakan." },
  { icon: Users, title: "Sistem Koperasi", desc: "Manajemen anggota, simpan pinjam, dan laporan keuangan terotomatisasi." },
  { icon: Activity, title: "Dashboard Monitoring", desc: "Visualisasi data real-time untuk pengambilan keputusan bisnis yang tepat." },
  { icon: Building, title: "Sistem Administrasi", desc: "Digitalisasi persuratan dan administrasi kantor yang aman dan efisien." },
  { icon: LayoutTemplate, title: "Web SaaS Custom", desc: "Pengembangan Software as a Service sesuai model bisnis unik Anda." },
  { icon: Wrench, title: "Maintenance Website", desc: "Layanan pemeliharaan, update keamanan, dan optimasi performa rutin." },
  { icon: Cloud, title: "Hosting & Deployment", desc: "Infrastruktur cloud yang stabil, aman, dan scalable untuk aplikasi Anda." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } as any }
};

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Layanan Kami</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Solusi Digital <span className="text-gradient">End-to-End</span></h2>
            <p className="text-muted-foreground text-lg">
              Kami menyediakan berbagai layanan pengembangan sistem dan website untuk menjawab segala kebutuhan digitalisasi bisnis Anda.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="h-full">
                <Card className="h-full bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2 hover:shadow-[0_10px_30px_-15px_rgba(37,99,235,0.3)]">
                  <CardContent className="p-6 flex flex-col items-start text-left">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3 leading-tight">{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
