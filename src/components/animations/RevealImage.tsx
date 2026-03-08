"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface RevealImageProps {
    src: string;
    alt: string;
    className?: string;
    width?: number;
    height?: number;
    fill?: boolean;
    priority?: boolean;
    objectFit?: "cover" | "contain";
    objectPosition?: string;
}

export default function RevealImage({
    src,
    alt,
    className,
    width,
    height,
    fill,
    priority,
    objectFit = "cover",
    objectPosition = "center",
}: RevealImageProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
                className="h-full w-full"
            >
                <Image
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    fill={fill}
                    priority={priority}
                    onLoadingComplete={() => setIsLoaded(true)}
                    className={`transition-transform duration-[2000ms] ease-out ${isLoaded ? "scale-100" : "scale-110"
                        } ${objectFit === "contain" ? "object-contain" : "object-cover"}`}
                    style={{ objectPosition }}
                />
            </motion.div>
        </div>
    );
}
