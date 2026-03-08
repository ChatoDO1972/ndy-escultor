"use client";

import { motion } from "framer-motion";
import RevealImage from "@/components/animations/RevealImage";

export default function Biografia() {
    return (
        <div className="pt-32 pb-32">
            <header className="px-8 md:px-32 mb-32">
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-brand-gold text-xs uppercase tracking-[0.6em] block mb-8"
                >
                    El Autor
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-[12rem] font-serif leading-[0.85] tracking-tighter"
                >
                    Vida & <br />
                    <span className="italic whitespace-nowrap">Trayectoria</span>
                </motion.h1>
            </header>

            <section className="px-8 md:px-32 grid grid-cols-1 md:grid-cols-12 gap-24 items-start">
                <div className="md:col-span-5 space-y-12 text-brand-offwhite/80 font-light leading-relaxed text-lg text-justify">
                    <p className="text-white text-xl font-serif italic border-l-2 border-brand-gold pl-8 py-4">
                        Nicolás Domecq Ybarra nació en Sevilla en 1944, trasladándose a los pocos días a Jerez, donde desde entonces tiene su domicilio habitual.
                    </p>
                    <p>
                        Es un escultor autodidacta que comienza en 1981 y que hasta la fecha ha realizado más de un centenar de esculturas dotadas de increíble precisión y de una fuerza expresiva inigualable.
                    </p>

                    <div className="relative mt-24">
                        <RevealImage
                            src="/images/nicolas.jpg"
                            alt="Nicolás Domecq en su estudio"
                            className="aspect-[2/3] shadow-2xl grayscale contrast-125"
                            fill
                        />
                        <p className="text-xs uppercase tracking-widest text-brand-gold mt-6 text-center">Nicolás Domecq trabajando en su estudio</p>
                    </div>
                </div>

                <div className="md:col-span-1" />

                <div className="md:col-span-6 space-y-16">
                    <div className="space-y-8 text-brand-offwhite/70 font-light leading-relaxed text-lg text-justify">
                        <p>
                            Experto ganadero, más que aficionado podríamos decir que apasionado del caballo, conoce a la perfección su anatomía, sus sistema muscular y nervioso, su conformación y sus aires, lo cual le permite lograr figuras plenas de realidad y vigor.
                        </p>
                        <p>
                            Desde pequeño —lo lleva en la sangre—, tuvo una particular inclinación a la cacería en todas sus formas y variaciones, observando “in situ” ese mundo fascinante de los animales en libertad que se abre en los paisajes marismeños y serranos: el salto inverosimil del corzo; el vibrante y espléndido bramido del venado en la berrea; la asustada mirada de la corza en la albina, recelosa de las alimañas.
                        </p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="bg-white/5 border border-white/10 p-16 relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold" />
                        <p className="font-serif text-2xl italic leading-relaxed text-white mb-8">
                            "Todo esto que cualquiera ve sin sacar conclusiones ni recordarlo, él, con su alma de artista y ojos de aficionado, lo traslada con maestría sin igual a sus maravillosos bronces."
                        </p>
                        <div className="flex justify-between items-center">
                            <span className="text-brand-gold text-xs uppercase tracking-[0.5em] font-bold">Antonio de León</span>
                            <div className="w-12 h-[1px] bg-brand-gold/30" />
                        </div>
                    </motion.div>

                    <div className="space-y-8 text-brand-offwhite/70 font-light leading-relaxed text-lg text-justify">
                        <p>
                            De esos vivos y palpitantes modelos nació y desarrolló su obra, alimentada por la experiencia, movida por la sinceridad y rematada por su arte.
                        </p>
                        <p>
                            Más de cincuenta exposiciones, marcadas por el éxito y coleccionistas de todo el mundo, acreditan el arte sin igual y prodigioso de Nicolás Domecq.
                        </p>
                    </div>
                </div>
            </section>

            {/* Luxury Quote Section */}
            <section className="mt-48 py-48 bg-black/20 text-center">
                <h2 className="text-4xl md:text-7xl font-serif max-w-5xl mx-auto px-8 leading-tight italic opacity-90">
                    "La escultura no es lo que ves, sino lo que dejas de ver para encontrar el alma."
                </h2>
            </section>
        </div>
    );
}
