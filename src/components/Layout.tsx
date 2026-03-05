"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Experience", href: "#experience" },
        { name: "Education", href: "#education" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-nav py-4 shadow-lg shadow-black/40" : "bg-transparent py-6"
                    }`}
            >
                <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
                    <Link href="#" className="text-xl font-bold tracking-tighter hover:text-gold transition-colors">
                        MSY<span className="text-neon">.</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-zinc-300 hover:text-zinc-50 transition-all hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    <button className="md:hidden glass p-2 rounded-md hover:bg-white/10 transition-colors">
                        <Menu className="w-5 h-5 text-zinc-200" />
                    </button>
                </div>
            </motion.header>

            <main className="flex-1 w-full mx-auto">{children}</main>
        </div>
    );
}
