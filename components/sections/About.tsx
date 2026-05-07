"use client";

import { motion } from "framer-motion";
import { Globe, Briefcase, Mail, MessageCircle, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const founders = [
  {
    name: "Bernaldo Napitupulu",
    role: "Fullstack Developer",
    expertise: "Data & System Analyst",
    specialist: "Laravel, Flutter, PostgreSQL",
    image: "https://ui-avatars.com/api/?name=Bernaldo+Napitupulu&background=0D8ABC&color=fff&size=256",
    socials: { github: "#", linkedin: "#", email: "mailto:#" }
  },
  {
    name: "Marcelino George",
    role: "Frontend Engineer",
    expertise: "UI/UX Developer",
    specialist: "React & Modern Web Interface",
    image: "https://ui-avatars.com/api/?name=Marcelino+George&background=4F46E5&color=fff&size=256",
    socials: { github: "#", linkedin: "#", email: "mailto:#" }
  }
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Mengenal <span className="text-gradient">Allinodev</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-3xl mx-auto"
          >
            Kami adalah software house yang berdedikasi membangun sistem informasi, aplikasi web, dan solusi digital kustom dengan standar performa dan keamanan tinggi.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text/Visi Misi */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Inovasi Tanpa Batas</h3>
              <p className="text-muted-foreground leading-relaxed">
                Di Allinodev, kami memadukan desain UI/UX premium dengan arsitektur backend yang solid. Pengalaman kami mencakup pengembangan Sistem Informasi Sekolah, Dashboard Monitoring, Website Travel, hingga Platform SaaS kompleks.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Visi & Misi</h3>
              <ul className="space-y-3">
                {[
                  "Mendongkrak transformasi digital UMKM dan korporasi",
                  "Mengedepankan best-practice dalam setiap baris kode",
                  "Memberikan dukungan dan maintenance jangka panjang"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <ChevronRight className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Founders Profile */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {founders.map((founder, index) => (
              <Card key={index} className="glass-card border-white/10 bg-white/5 overflow-hidden group hover:border-primary/50 transition-colors duration-300">
                <CardContent className="p-6">
                  <div className="mb-6 relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary transition-colors">
                    <img 
                      src={founder.image} 
                      alt={founder.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-center space-y-2">
                    <h4 className="text-lg font-bold text-foreground">{founder.name}</h4>
                    <p className="text-sm font-medium text-primary">{founder.role}</p>
                    <p className="text-xs text-muted-foreground">{founder.expertise}</p>
                    <div className="pt-2">
                      <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/70 border border-white/10 inline-block">
                        {founder.specialist}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-6 pt-6 border-t border-white/10">
                    <Link href={founder.socials.github} className="text-muted-foreground hover:text-white transition-colors">
                      <Globe size={18} />
                    </Link>
                    <Link href={founder.socials.linkedin} className="text-muted-foreground hover:text-[#0A66C2] transition-colors">
                      <Briefcase size={18} />
                    </Link>
                    <Link href={founder.socials.email} className="text-muted-foreground hover:text-primary transition-colors">
                      <Mail size={18} />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
