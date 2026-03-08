import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import SmoothScroll from "@/components/animations/SmoothScroll";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-serif",
});

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-sans",
});

export const metadata: Metadata = {
    title: "Nicolás Domecq Ybarra | Escultor",
    description: "Web oficial de las esculturas de Nicolás Domecq Ybarra.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es" className={`${playfair.variable} ${montserrat.variable}`}>
            <body className="antialiased">
                <SmoothScroll>
                    <div className="bg-brand-brown min-h-screen text-brand-offwhite">
                        {/* Artistic sub-nav for Escultor */}
                        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 md:px-16 backdrop-blur-md bg-brand-brown/40 border-b border-white/5">
                            <Link href="/">
                                <div className="font-serif text-2xl tracking-tighter text-brand-gold">N.D.Y</div>
                            </Link>
                            <div className="hidden md:flex gap-12">
                                {[
                                    { name: "Biografía", path: "/biografia" },
                                    { name: "Colecciones", path: "/esculturas" },
                                    { name: "Contacto", path: "/contacto" },
                                ].map((item, i) => (
                                    <Link key={item.name} href={item.path} className="group relative overflow-hidden">
                                        <span className="text-xs uppercase tracking-[0.4em] font-medium text-white/60 group-hover:text-brand-gold transition-colors">
                                            {item.name}
                                        </span>
                                    </Link>
                                ))}
                                {/* External link to the ganaderia site */}
                                <a href="https://ndy-ganaderia.vercel.app" className="group relative overflow-hidden">
                                    <span className="text-xs uppercase tracking-[0.4em] font-medium text-white/60 group-hover:text-brand-gold transition-colors">
                                        Ver Ganadería
                                    </span>
                                </a>
                            </div>
                        </nav>

                        <main>{children}</main>

                        <footer className="bg-black py-24 px-8 md:px-32 text-center border-t border-white/5">
                            <h4 className="font-serif text-4xl mb-8 text-brand-gold">Nicolás Domecq Ybarra</h4>
                            <p className="text-xs uppercase tracking-[0.8em] opacity-40">Escultor · Realismo & Alma</p>
                        </footer>
                    </div>
                </SmoothScroll>
            </body>
        </html>
    );
}
