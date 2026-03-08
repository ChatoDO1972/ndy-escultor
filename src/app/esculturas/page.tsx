"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import RevealImage from "@/components/animations/RevealImage";
import { cn } from "@/lib/utils";

const items = [
    // CABALLOS
    { id: 1, cat: "caballos", title: "Monumento Álvaro Domecq", img: "/images/monumentoavenida.jpg" },
    { id: 2, cat: "caballos", title: "Al Trote", img: "/images/esculturas/caballos/c_al_trote.jpg" },
    { id: 3, cat: "caballos", title: "El Batacazo", img: "/images/esculturas/caballos/c_batacazo.jpg" },
    { id: 4, cat: "caballos", title: "Belleza", img: "/images/esculturas/caballos/c_belleza.jpg" },
    { id: 5, cat: "caballos", title: "Caballo en Calesera", img: "/images/esculturas/caballos/c_caballo_calesera.jpg" },
    { id: 6, cat: "caballos", title: "La Calesera", img: "/images/esculturas/caballos/c_calesera.jpg" },
    { id: 7, cat: "caballos", title: "A la Grupa", img: "/images/esculturas/caballos/c_grupa.jpg" },
    { id: 8, cat: "caballos", title: "No te Pases", img: "/images/esculturas/caballos/c_no_te_pases.jpg" },
    { id: 9, cat: "caballos", title: "Orgullo", img: "/images/esculturas/caballos/c_orgullo.jpg" },
    { id: 10, cat: "caballos", title: "Pitter", img: "/images/esculturas/caballos/c_pitter.jpg" },
    { id: 11, cat: "caballos", title: "El Potrillo", img: "/images/esculturas/caballos/c_potrillo.jpg" },
    { id: 12, cat: "caballos", title: "El Presentador", img: "/images/esculturas/caballos/c_presentador.jpg" },
    { id: 13, cat: "caballos", title: "Semental Árabe", img: "/images/esculturas/caballos/c_semental_arabe.jpg" },
    { id: 14, cat: "caballos", title: "Una Copa", img: "/images/esculturas/caballos/c_una_copa.jpg" },
    { id: 15, cat: "caballos", title: "A la Vaquera", img: "/images/esculturas/caballos/c_vaquera.jpg" },

    // TOROS
    { id: 16, cat: "toros", title: "Cabeza de Toro", img: "/images/esculturas/toros/t_cabeza.jpg" },
    { id: 17, cat: "toros", title: "Toro Embistiendo", img: "/images/esculturas/toros/t_embistiendo.jpg" },
    { id: 18, cat: "toros", title: "Toro de Frente", img: "/images/esculturas/toros/t_frente.jpg" },
    { id: 19, cat: "toros", title: "El Garrochista", img: "/images/esculturas/toros/t_garrochista.jpg" },
    { id: 20, cat: "toros", title: "Semental Bravo", img: "/images/esculturas/toros/t_semental_bravo.jpg" },

    // CAZA
    { id: 21, cat: "caza", title: "Venado Acostado", img: "/images/esculturas/caza/cz_acostado.jpg" },
    { id: 22, cat: "caza", title: "Venado en Berrea", img: "/images/esculturas/caza/cz_berrea.jpg" },
    { id: 23, cat: "caza", title: "Cabeza de Venado", img: "/images/esculturas/caza/cz_cabeza.jpg" },
    { id: 24, cat: "caza", title: "El Campeón", img: "/images/esculturas/caza/cz_campeon.jpg" },
    { id: 25, cat: "caza", title: "El Corzo", img: "/images/esculturas/caza/cz_corzo.jpg" },
    { id: 26, cat: "caza", title: "Corzo Grande", img: "/images/esculturas/caza/cz_corzo_grande.jpg" },
    { id: 27, cat: "caza", title: "Guiña", img: "/images/esculturas/caza/cz_guihna.jpg" },
    { id: 28, cat: "caza", title: "Jabalí", img: "/images/esculturas/caza/cz_jabali.jpg" },
    { id: 29, cat: "caza", title: "El Matacán", img: "/images/esculturas/caza/cz_matacan.jpg" },
    { id: 30, cat: "caza", title: "La Perdiz", img: "/images/esculturas/caza/cz_perdiz.jpg" },
    { id: 31, cat: "caza", title: "Perros", img: "/images/esculturas/caza/cz_perros.jpg" },
    { id: 32, cat: "caza", title: "Podenco Valiente", img: "/images/esculturas/caza/cz_podenco_valiente.jpg" },
    { id: 33, cat: "caza", title: "Venado Saltando", img: "/images/esculturas/caza/cz_saltando.jpg" },
];

export default function Esculturas() {
    const [filter, setFilter] = useState("todos");

    const filtered = filter === "todos" ? items : items.filter(i => i.cat === filter);

    return (
        <div className="pt-48 pb-48">
            <header className="px-8 md:px-32 mb-32">
                <span className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold block mb-8">La Colección Completa</span>
                <h1 className="text-6xl md:text-[12rem] font-serif tracking-tighter leading-none mb-12">
                    Bronce & <br /> <span className="italic text-white/40">Espíritu</span>
                </h1>

                <div className="flex flex-wrap gap-12 border-b border-white/10 pb-8">
                    {["todos", "caballos", "toros", "caza"].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`text-xs uppercase tracking-[0.4em] font-bold transition-all ${filter === f ? "text-brand-gold" : "text-white/30 hover:text-white"}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </header>

            <div className="px-8 md:px-32">
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-12 gap-12"
                >
                    <AnimatePresence mode="popLayout">
                        {filtered.map((item, i) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                                className={cn(
                                    "relative group cursor-pointer",
                                    (i % 5 === 0) ? "md:col-span-8" : "md:col-span-4",
                                    (i % 4 === 1) ? "md:mt-24" : ""
                                )}
                            >
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <RevealImage
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                                        fill
                                    />
                                </div>
                                <div className="mt-6 border-b border-white/5 pb-4">
                                    <h3 className="text-xl font-serif text-white group-hover:text-brand-gold transition-colors">{item.title}</h3>
                                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/20 mt-2">{item.cat}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* series limitadas note */}
            <div className="mt-48 text-center opacity-30">
                <p className="text-xs uppercase tracking-[1em]">Series limitadas y numeradas</p>
            </div>
        </div>
    );
}
