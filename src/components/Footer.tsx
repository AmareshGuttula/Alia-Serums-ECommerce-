"use client";

import React from "react";
import { Instagram, Twitter, Facebook } from "lucide-react";
import Link from "next/link";

const Footer = () => {
    const footerLinks = [
        {
            title: "Company",
            links: [
                { name: "Home", href: "/" },
                { name: "Mentors", href: "#" },
                { name: "About Us", href: "#" },
            ],
        },
        {
            title: "Support",
            links: [
                { name: "Contact Us", href: "#" },
                { name: "Blogs", href: "#" },
            ],
        },
        {
            title: "Information",
            links: [
                { name: "FAQ", href: "#" },
                { name: "Shipping & Delivery", href: "#" },
                { name: "T&C", href: "#" },
                { name: "Privacy Policy", href: "#" },
                { name: "Return Policy", href: "#" },
            ],
        },
    ];

    return (
        <footer className="bg-white border-t border-foreground/5 pt-24 pb-12">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Column */}
                    <div className="flex flex-col items-start">
                        <h2 className="text-2xl font-serif tracking-[0.2em] mb-6">ALIA SERUM</h2>
                        <p className="text-grey text-sm mb-8 max-w-xs leading-relaxed">
                            Premium skincare solutions backed by science. We focus on efficacy, transparency, and minimal environmental impact.
                        </p>
                        <div className="flex space-x-6 text-foreground/60">
                            <Link href="#" className="hover:text-blue-accent transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="hover:text-blue-accent transition-colors"><Twitter size={20} /></Link>
                            <Link href="#" className="hover:text-blue-accent transition-colors"><Facebook size={20} /></Link>
                        </div>
                    </div>

                    {/* Nav Columns */}
                    {footerLinks.map((column) => (
                        <div key={column.title}>
                            <h3 className="text-sm uppercase tracking-widest font-semibold mb-8 text-foreground">
                                {column.title}
                            </h3>
                            <ul className="space-y-4">
                                {column.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-grey text-sm hover:text-foreground transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-foreground/5 pt-12 flex flex-col md:flex-row justify-between items-center text-xs tracking-widest text-grey/60 uppercase">
                    <p>© {new Date().getFullYear()} Alia Serum. All rights reserved.</p>
                    <div className="flex space-x-12 mt-6 md:mt-0">
                        <Link href="#" className="hover:text-foreground transition-colors">Instagram</Link>
                        <Link href="#" className="hover:text-foreground transition-colors">LinkedIn</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
