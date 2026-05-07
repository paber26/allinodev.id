"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageSquare, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactCTA() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden glass-card relative">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] -z-10" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />

          <div className="grid lg:grid-cols-2 gap-12 p-8 md:p-12 lg:p-16">
            
            {/* CTA Content */}
            <div className="flex flex-col justify-center space-y-8">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
                >
                  Siap Membawa Bisnis Anda ke <span className="text-gradient">Era Digital?</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-muted-foreground text-lg"
                >
                  Jadwalkan sesi konsultasi gratis dengan tim expert kami untuk membahas bagaimana teknologi dapat mempercepat pertumbuhan bisnis Anda.
                </motion.p>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button size="lg" className="h-14 px-8 text-base bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] transition-all">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Chat WhatsApp
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-base border-white/10 bg-white/5 hover:bg-white/10">
                  Konsultasi Online
                </Button>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-black/20 p-8 rounded-2xl border border-white/10 backdrop-blur-md relative"
            >
              {isSuccess ? (
                <div className="absolute inset-0 bg-background/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center text-center p-8 z-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-green-500 mb-6 mx-auto" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Pesan Terkirim!</h3>
                  <p className="text-muted-foreground">
                    Terima kasih telah menghubungi Allinodev. Tim kami akan segera menghubungi Anda kembali.
                  </p>
                </div>
              ) : null}

              <h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Nama Lengkap</label>
                    <Input required placeholder="John Doe" className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Email</label>
                    <Input required type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">No. WhatsApp</label>
                    <Input required placeholder="0812xxxxxx" className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Jenis Bisnis</label>
                    <Input required placeholder="Travel, Sekolah, UMKM..." className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Kebutuhan Project</label>
                  <Input required placeholder="Pembuatan Landing Page..." className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Pesan Tambahan</label>
                  <Textarea placeholder="Ceritakan lebih detail tentang project Anda..." className="bg-white/5 border-white/10 focus-visible:ring-primary min-h-[100px] resize-none" />
                </div>

                <Button type="submit" disabled={isLoading} className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground mt-4">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Kirim Pesan
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
