import { Skeleton } from "@/components/ui/skeleton";
import { FlightSearch } from "./FlightSearch";

interface HeroSectionProps {
    banner?: { url: string };
    color?: string;
    backgroundColor?: string;
    isLoading?: boolean;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export function HeroSection({
    banner,
    color,
    backgroundColor,
    isLoading,
    searchQuery,
    setSearchQuery
}: HeroSectionProps) {

    if (isLoading) {
        return (
            <div className="relative">
                <Skeleton className="h-[500px] w-full" />
                <div className="container relative z-10 mx-auto -mt-24 px-4 sm:px-6 lg:px-8">
                    <Skeleton className="h-24 w-full rounded-xl" />
                </div>
            </div>
        );
    }

    return (
        <div className="relative">
            {/* Background Image */}
            <div
                className="relative h-[500px] w-full bg-slate-900 bg-cover bg-center transition-all duration-500"
                style={{
                    backgroundImage: `url("${banner?.url || 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05'}")`
                }}
            >
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="px-4 text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                            Let the journey begin
                        </h1>
                        <p className="mt-4 text-lg text-slate-200 sm:text-xl">
                            Discover amazing packages for your next adventure
                        </p>
                    </div>
                </div>
            </div>

            {/* Floating Flight Search Bar */}
            <div className="container relative z-10 mx-auto -mt-24 px-4 sm:px-6 lg:px-8">
                <FlightSearch
                    color={color}
                    backgroundColor={backgroundColor}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
            </div>
        </div>
    );
}
