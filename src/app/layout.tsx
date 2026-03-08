"use client";

import Link from "next/link";
import SmoothScroll from "@/components/animations/SmoothScroll";

export default function EscultorLayout({ children }: { children: React.ReactNode }) {
    return (
        <SmoothScroll>
            <div className="bg-brand-brown min-h-screen text-brand-offwhite">
                {/* Artistic sub-nav for Escultor */}
                <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 md:px-16 backdrop-blur-md bg-brand-brown/40 border-b border-white/5">
                    <Link href="/">
                        <div className="font-serif text-2xl tracking-tighter text-brand-gold">N.D.Y</div>
                    </Link>
                    <div className="hidden md:flex gap-12">
                        {[
                            { name: "Biografía", path: "/escultor/biografia" },
                            { name: "Colecciones", path: "/escultor/esculturas" },
                            { name: "Contacto", path: "/escultor/contacto" },
                            { name: "Ver Ganadería", path: "/ganadero" },
                        ].map((item, i) => (
                            <Link key={item.name} href={item.path} className="group relative overflow-hidden">
                                <span className="text-xs uppercase tracking-[0.4em] font-medium text-white/60 group-hover:text-brand-gold transition-colors">
                                    {item.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </nav>

                <main>{children}</main>

                <footer className="bg-black py-24 px-8 md:px-32 text-center border-t border-white/5">
                    <h4 className="font-serif text-4xl mb-8 text-brand-gold">Nicolás Domecq Ybarra</h4>
                    <p className="text-xs uppercase tracking-[0.8em] opacity-40">Escultor · Realismo & Alma</p>
                </footer>
            </div>
        </SmoothScroll>
    );
}
