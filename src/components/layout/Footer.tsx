import { Skeleton } from "@/components/ui/skeleton";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

interface FooterProps {
    title?: string;
    color?: string;
    backgroundColor?: string;
    isLoading?: boolean;
}

export function Footer({ title = "TravelApp", color = "#fff", backgroundColor = "#0f172a", isLoading }: FooterProps) {

    if (isLoading) {
        return (
            <footer className="bg-slate-900 text-slate-300 py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-32 bg-slate-800" />
                            <Skeleton className="h-16 w-full bg-slate-800" />
                        </div>
                    </div>
                </div>
            </footer>
        )
    }

    return (
        <footer
            className="text-slate-300 transition-colors duration-300"
            style={{ backgroundColor }}
        >
            <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold" style={{ color }}>{title}</h3>
                        <p className="text-sm" style={{ color }}>
                            Your trusted partner for unforgettable travel experiences. Explore the world with confidence.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:opacity-80" style={{ color }}><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:opacity-80" style={{ color }}><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="hover:opacity-80" style={{ color }}><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:opacity-80" style={{ color }}><Youtube className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color }}>Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>About Us</a></li>
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Carriers</a></li>
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Blog</a></li>
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Press</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color }}>Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Help Center</a></li>
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Terms of Service</a></li>
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Legal</a></li>
                            <li><a href="#" className="hover:opacity-80" style={{ color }}>Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider" style={{ color }}>Contact</h3>
                        <ul className="space-y-2 text-sm">
                            <li style={{ color }}>info@travelapp.com</li>
                            <li style={{ color }}>+1 (555) 123-4567</li>
                            <li style={{ color }}>123 Travel Street, City, Country</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-800/10 pt-8 text-center text-sm">
                    <p style={{ color }}>&copy; {new Date().getFullYear()} {title}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
