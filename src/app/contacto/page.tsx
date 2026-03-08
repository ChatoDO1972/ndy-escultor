"use client";

import { motion } from "framer-motion";

export default function ContactoEscultor() {
    return (
        <div className="pt-48 pb-48 px-8 md:px-32 bg-brand-brown min-h-screen text-brand-offwhite">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-24">

                <div className="md:col-span-12 lg:col-span-5 space-y-16">
                    <header>
                        <span className="text-brand-gold text-xs uppercase tracking-[0.6em] block mb-8 text-white/40">Inquisición Artística</span>
                        <h1 className="text-6xl md:text-9xl font-serif tracking-tighter leading-none text-white">
                            El Alma <br />
                            <span className="italic text-brand-gold opacity-80">del Bronce</span>
                        </h1>
                    </header>

                    <div className="space-y-12">
                        <div className="group">
                            <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold block mb-4 opacity-50">Localización</span>
                            <p className="font-serif text-3xl text-white group-hover:text-brand-gold transition-colors">Avenida San Joaquin nº2, <br />11407 Jerez de la Frontera</p>
                        </div>
                        <div className="group">
                            <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold block mb-4 opacity-50">Email del Autor</span>
                            <p className="font-serif text-3xl text-white group-hover:text-brand-gold transition-colors">nicolas@domecqybarra.es</p>
                        </div>
                        <div className="group">
                            <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold block mb-4 opacity-50">Atención Directa</span>
                            <p className="font-serif text-3xl text-white group-hover:text-brand-gold transition-colors">+34 956 30 74 97</p>
                        </div>
                    </div>
                </div>

                <div className="hidden lg:block md:col-span-1" />

                <div className="md:col-span-12 lg:col-span-6 flex flex-col justify-center">
                    <form className="space-y-12 w-full">
                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="NOMBRE DEL COLECCIONISTA"
                                className="w-full bg-transparent border-b border-white/10 py-6 text-xs uppercase tracking-widest placeholder:text-white/20 focus:outline-none focus:border-brand-gold transition-colors text-white"
                            />
                            <span className="absolute bottom-0 left-0 h-[1px] bg-brand-gold w-0 group-focus-within:w-full transition-all duration-700" />
                        </div>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="DIRECCIÓN DE CORREO"
                                className="w-full bg-transparent border-b border-white/10 py-6 text-xs uppercase tracking-widest placeholder:text-white/20 focus:outline-none focus:border-brand-gold transition-colors text-white"
                            />
                            <span className="absolute bottom-0 left-0 h-[1px] bg-brand-gold w-0 group-focus-within:w-full transition-all duration-700" />
                        </div>
                        <div className="relative group">
                            <textarea
                                rows={4}
                                placeholder="MENSAJE O CONSULTA SOBRE LA OBRA"
                                className="w-full bg-transparent border-b border-white/10 py-6 text-xs uppercase tracking-widest placeholder:text-white/20 focus:outline-none focus:border-brand-gold transition-colors resize-none text-white"
                            />
                            <span className="absolute bottom-0 left-0 h-[1px] bg-brand-gold w-0 group-focus-within:w-full transition-all duration-700" />
                        </div>

                        <button className="group flex items-center gap-8 mt-12 bg-white/5 border border-white/10 p-8 hover:bg-brand-gold hover:border-brand-gold transition-all duration-500">
                            <span className="text-white text-xs uppercase tracking-[0.5em] font-bold">Enviar Consulta</span>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:translate-x-2 transition-transform">
                                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
