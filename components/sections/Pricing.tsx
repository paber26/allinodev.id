"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    description: "Sempurna untuk personal brand atau bisnis baru.",
    price: "Rp 3 Juta",
    duration: "mulai dari",
    popular: false,
    features: [
      "Website Landing Page",
      "Desain Responsive (Mobile First)",
      "Basic SEO Optimization",
      "Performa Cepat",
      "Integrasi WhatsApp/Social Media",
      "1 Bulan Free Maintenance"
    ],
    ctaText: "Pilih Starter",
    ctaVariant: "outline"
  },
  {
    name: "Business",
    description: "Solusi lengkap untuk perusahaan skala menengah.",
    price: "Rp 7 Juta",
    duration: "mulai dari",
    popular: true,
    features: [
      "Website Multi Halaman",
      "Dashboard Admin (CMS)",
      "Desain Premium Custom",
      "Advanced SEO Optimization",
      "Integrasi Analytics",
      "Setup Domain & Hosting",
      "3 Bulan Free Maintenance"
    ],
    ctaText: "Pilih Business",
    ctaVariant: "default"
  },
  {
    name: "Custom / SaaS",
    description: "Sistem berskala besar dengan kebutuhan spesifik.",
    price: "Custom",
    duration: "hubungi kami",
    popular: false,
    features: [
      "Platform SaaS Lengkap",
      "Integrasi API & Database",
      "Arsitektur Microservices",
      "Keamanan Tingkat Tinggi",
      "Payment Gateway",
      "SLA & Dedicated Support 24/7"
    ],
    ctaText: "Konsultasi Kebutuhan",
    ctaVariant: "outline"
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative bg-background">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Harga Transparan</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Investasi <span className="text-gradient">Terbaik</span></h2>
          <p className="text-muted-foreground text-lg">
            Kami menawarkan struktur harga yang jelas tanpa biaya tersembunyi. Pilih paket yang sesuai dengan skala bisnis Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`h-full ${plan.popular ? 'md:-my-4 z-10' : ''}`}
            >
              <Card className={`relative h-full flex flex-col ${
                plan.popular 
                  ? 'border-primary/50 shadow-[0_0_40px_rgba(37,99,235,0.2)] bg-gradient-premium' 
                  : 'bg-white/5 border-white/10'
              }`}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                      Paling Populer
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-muted-foreground min-h-[40px]">
                    {plan.description}
                  </CardDescription>
                  <div className="mt-6 flex flex-col items-center justify-center">
                    <span className="text-sm text-muted-foreground mb-1">{plan.duration}</span>
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <ul className="space-y-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check size={18} className="text-primary shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className="pt-8">
                  <Button 
                    className={`w-full h-12 ${plan.popular ? "shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_25px_rgba(37,99,235,0.5)]" : ""}`}
                    variant={plan.ctaVariant as any}
                  >
                    {plan.ctaText}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
