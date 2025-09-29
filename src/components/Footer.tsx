"use client";

import { Facebook, Linkedin, Twitter, Instagram, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-10 md:py-14">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    <div>
                        <h2 className="text-xl font-bold mb-4">Business Logo</h2>
                        <div className="flex space-x-4 text-gray-600">
                            <a href="#"><Facebook className="w-5 h-5 hover:text-blue-600" /></a>
                            <a href="#"><Linkedin className="w-5 h-5 hover:text-blue-600" /></a>
                            <a href="#"><Twitter className="w-5 h-5 hover:text-blue-600" /></a>
                            <a href="#"><Instagram className="w-5 h-5 hover:text-pink-500" /></a>
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold mb-3">Our Services</h3>
                        <ul className="space-y-2 text-gray-600 text-sm">
                            <li><a href="#">Plumbing</a></li>
                            <li><a href="#">Drainage</a></li>
                            <li><a href="#">Bathrooms</a></li>
                            <li><a href="#">Commercial</a></li>
                        </ul>
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold mb-3">Useful Links</h3>
                            <ul className="space-y-2 text-gray-600 text-sm">
                                <li><a href="#">Contact Us</a></li>
                                <li><a href="#">Updates</a></li>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Rates</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-3">Customer Services</h3>
                            <ul className="space-y-2 text-gray-600 text-sm">
                                <li><a href="#">Updates</a></li>
                                <li><a href="#">Locations</a></li>
                                <li><a href="#">Sitemap</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-semibold mb-3">Contact Info</h3>
                        <ul className="space-y-3 text-gray-600 text-sm">
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-0.5" />
                                <span>1 Sail Street, London, SE11 6NQ</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <a href="mailto:enquiries@PlumbingPros.com">enquiries@PlumbingPros.com</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <a href="tel:02045276474">020 4527 6474</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center mt-10  pt-6 text-xs text-gray-500">
                    <p>© Plumbing Pros. All Rights Reserved</p>
                    <p className="mt-2 md:mt-0">Website by IH Adventure And Creative</p>
                </div>
            </div>
        </footer>
    );
}
