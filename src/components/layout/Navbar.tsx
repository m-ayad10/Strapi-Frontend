import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

interface NavbarProps {
    title?: string;
    color?: string;
    backgroundColor?: string;
    isLoading?: boolean;
}

export function Navbar({ title = "TravelApp", color = "#111", backgroundColor = "#fff", isLoading }: NavbarProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    if (isLoading) {
        return (
            <nav className="border-b bg-white">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Skeleton className="h-8 w-32" />
                    <div className="hidden gap-x-8 md:flex">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-16" />
                    </div>
                    <Skeleton className="h-10 w-24" />
                </div>
            </nav>
        );
    }

    return (
        <nav
            className="border-b transition-colors duration-300"
            style={{
                backgroundColor: backgroundColor || 'transparent',
                borderColor: color ? `${color}20` : undefined
            }}
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div
                            className="flex h-8 w-8 items-center justify-center rounded-md text-white"
                            style={{ backgroundColor: color }}
                        >
                            <Globe className="h-5 w-5" />
                        </div>
                        <span
                            className="text-xl font-bold"
                            style={{ color }}
                        >
                            {title}
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex md:gap-x-8 items-center">
                    {['Home', 'Holidays', 'Flights', 'Hotels'].map((item) => (
                        <Link
                            key={item}
                            to="/"
                            className="text-sm font-medium transition-opacity hover:opacity-80"
                            style={{ color }}
                        >
                            {item}
                        </Link>
                    ))}
                    <Link
                        to="/manage"
                        className={`text-sm font-bold transition-opacity hover:opacity-80 ${location.pathname === '/manage' ? 'underline decoration-2 underline-offset-4' : ''}`}
                        style={{ color }}
                    >
                        Manage
                    </Link>
                </div>

                {/* Desktop Actions */}
                <div className="hidden items-center gap-4 md:flex">
                    <Button variant="ghost" style={{ color }}>Sign In</Button>
                    <Button style={{ backgroundColor: color, color: backgroundColor }}>Register</Button>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex md:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{ color }}
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="border-t md:hidden">
                    <div className="space-y-1 px-4 py-4">
                        <Link to="/" className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-100">Home</Link>
                        <Link to="/" className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-100">Holidays</Link>
                        <Link to="/" className="block rounded-md px-3 py-2 text-base font-medium text-blue-600 bg-blue-50">Flights</Link>
                        <Link to="/" className="block rounded-md px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-100">Hotels</Link>
                        <Link to="/manage" className="block rounded-md px-3 py-2 text-base font-bold text-slate-900 hover:bg-slate-100">Manage</Link>
                        <div className="mt-4 flex flex-col gap-2">
                            <Button variant="outline" className="w-full">Sign In</Button>
                            <Button className="w-full">Register</Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
