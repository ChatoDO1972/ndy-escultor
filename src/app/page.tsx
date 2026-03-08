"use client";

import { motion } from "framer-motion";
import RevealImage from "@/components/animations/RevealImage";
import Link from "next/link";

export default function Escultor() {
    return (
        <div className="pt-24 bg-brand-brown">
            {/* Imponente Hero */}
            <section className="relative h-[90vh] overflow-hidden">
                <RevealImage
                    src="/images/monumentoavenida.jpg"
                    alt="Sculpture Heritage"
                    className="h-full w-full opacity-60 contrast-125"
                    fill
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown via-transparent to-brand-brown/20" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
                    >
                        <h1 className="text-white font-serif text-6xl md:text-[14rem] tracking-tighter leading-none mb-4">
                            Bronce & <br /> <span className="italic text-brand-gold opacity-80">Alma</span>
                        </h1>
                        <p className="text-white/40 text-xs md:text-sm uppercase tracking-[1em] font-medium">Nicolás Domecq Ybarra</p>
                    </motion.div>
                </div>
            </section>

            {/* Overview */}
            <section className="px-8 md:px-32 py-48 grid grid-cols-1 md:grid-cols-12 gap-24 items-center">
                <div className="md:col-span-12 lg:col-span-9 bg-black/5 rounded-sm overflow-hidden">
                    <RevealImage
                        src="/images/nicolas.jpg"
                        alt="Nicolás Domecq working"
                        className="aspect-[4/5] md:aspect-[3/2] grayscale contrast-125 shadow-2xl"
                        fill
                        objectFit="cover"
                        objectPosition="top"
                    />
                </div>
                <div className="md:col-span-12 lg:col-span-3 space-y-12">
                    <span className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold">Trayectoria</span>
                    <h2 className="text-5xl md:text-8xl font-serif text-white leading-[0.9]">
                        Capturar la <br /> <span className="italic">Vida</span>
                    </h2>
                    <p className="text-white/40 font-light text-lg leading-relaxed text-left">
                        Escultor autodidacta desde 1981. Cada pieza es un estudio anatómico profundo donde el movimiento se congela en el metal pero conserva su energía vital.
                    </p>
                    <Link href="/esculturas" className="group flex items-center gap-8 mt-12 bg-white/5 border border-white/10 p-8 hover:bg-brand-gold hover:border-brand-gold transition-all duration-500">
                        <span className="text-white text-xs uppercase tracking-[0.5em] font-bold">Ver Colecciones</span>
                        <span className="text-white text-2xl group-hover:translate-x-2 transition-transform">→</span>
                    </Link>
                </div>
            </section>
        </div>
    );
}
