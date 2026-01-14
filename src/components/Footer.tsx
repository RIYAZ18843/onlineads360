"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-navy text-white pt-24 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                {/* CTA Section */}
                <div className="bg-primary rounded-3xl p-12 mb-24 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl shadow-blue-900/20">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Ready to transform your business?
                        </h2>
                        <p className="text-blue-100 text-lg max-w-xl">
                            Join over 15,000 entrepreneurs who are scaling faster with OnlineAds 360.
                        </p>
                    </div>
                    <Link 
                        href="/get-started" 
                        className="px-10 py-4 bg-white text-primary rounded-xl font-bold text-lg hover:bg-gray-50 transition-all whitespace-nowrap"
                    >
                        Get Started for Free
                    </Link>
                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                             <Image 
                                src="/logo.png" 
                                alt="OnlineAds 360" 
                                width={32} 
                                height={32} 
                                className="w-8 h-8 brightness-0 invert"
                            />
                            <span className="text-xl font-bold">OnlineAds 360</span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            The #1 all-in-one business platform for small business owners and entrepreneurs. Scale with confidence.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                                <Facebook size={20} />
                            </Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                                <Twitter size={20} />
                            </Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                                <Linkedin size={20} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-8">Platform</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Websites & Stores</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Marketing Automation</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Payments & Billing</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">CRM & Management</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Customer Messaging</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-8">Company</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Partners</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Press & Media</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Contact Support</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-8">Newsletter</h4>
                        <p className="text-gray-400 mb-6">Stay updated with the latest business tips and platform updates.</p>
                        <div className="flex gap-2">
                            <input 
                                type="email" 
                                placeholder="Email address" 
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-primary transition-colors"
                            />
                            <button className="p-2 bg-primary rounded-lg hover:bg-blue-700 transition-colors">
                                <Mail size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-500 text-sm">
                    <p>© 2026 OnlineAds 360 Inc. All rights reserved.</p>
                    <div className="flex items-center gap-8">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
