import type { TravelPackage } from "@/types";
import { PackageCard } from "./PackageCard";
import { Skeleton } from "@/components/ui/skeleton";

interface PackagesGridProps {
    packages: TravelPackage[];
    isLoading?: boolean;
    color?: string;
    backgroundColor?: string;
}

export function PackagesGrid({ packages, isLoading, color, backgroundColor }: PackagesGridProps) {

    if (isLoading) {
        return (
            <div className="space-y-8">
                <div className="text-center">
                    <Skeleton className="h-10 w-64 mx-auto mb-4" />
                    <Skeleton className="h-6 w-96 mx-auto" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="flex flex-col space-y-3">
                            <Skeleton className="h-[200px] w-full rounded-xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <section id="packages" className="space-y-8">
            <div className="text-center">
                <h2
                    className="text-3xl font-bold tracking-tight sm:text-4xl"
                    style={{ color: color }}
                >
                    {packages.length > 0 ? "Featured Packages" : "No Packages Found"}
                </h2>
                <p style={{ color: color }} className="mt-4 text-lg text-slate-600">
                    {packages.length > 0
                        ? "Explore our top-rated travel packages and find your perfect getaway."
                        : "Try adjusting your search terms to find more results."
                    }
                </p>
            </div>

            {packages.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                    {packages.map((pkg) => (
                        <PackageCard
                            key={pkg.id || pkg.name}
                            title={pkg.name}
                            price={pkg.price}
                            description={pkg.description}
                            image={pkg.image}
                            color={color}
                            backgroundColor={backgroundColor}
                        />
                    ))}
                </div>
            ) : (
                <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
                    <p className="text-slate-500">No packages available matching your search.</p>
                </div>
            )}
        </section>
    );
}
