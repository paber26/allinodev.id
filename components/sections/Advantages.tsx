"use client";

import { motion } from "framer-motion";
import { 
  Sparkles, Search, Smartphone, Shield, 
  Rocket, Server, HeadphonesIcon, Settings 
} from "lucide-react";

const advantages = [
  { icon: Sparkles, title: "Desain Premium", desc: "UI/UX modern dengan estetika tinggi dan interaktif." },
  { icon: Search, title: "SEO Friendly", desc: "Struktur HTML semantik agar mudah ditemukan di Google." },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Tampil sempurna di desktop, tablet, dan smartphone." },
  { icon: Rocket, title: "Performa Tinggi", desc: "Loading super cepat dengan optimasi gambar dan code." },
  { icon: Shield, title: "Keamanan Modern", desc: "Proteksi terhadap celah keamanan web standar industri." },
  { icon: Server, title: "Scalable System", desc: "Arsitektur siap menampung lonjakan traffic di masa depan." },
  { icon: Settings, title: "Custom Sesuai Kebutuhan", desc: "Fitur yang dibangun khusus mengikuti alur bisnis Anda." },
  { icon: HeadphonesIcon, title: "Maintenance Support", desc: "Dukungan teknis berkelanjutan setelah website rilis." }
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

export function Advantages() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Kenapa Memilih <span className="text-gradient">Allinodev</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Kami tidak hanya membuat website, kami membangun aset digital yang memberikan nilai nyata bagi bisnis Anda melalui standar kualitas tertinggi.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          {advantages.map((adv, index) => {
            const Icon = adv.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-6 text-muted-foreground group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                  <Icon size={32} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">{adv.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{adv.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
