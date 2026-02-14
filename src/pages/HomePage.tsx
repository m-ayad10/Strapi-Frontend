import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { PackagesGrid } from "@/components/packages/PackagesGrid";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { useTravel } from "@/context/TravelContext";
import type { TravelPackage } from "@/types";

export function HomePage() {
    const { tenantData, loading } = useTravel();
    const [searchQuery, setSearchQuery] = useState<string>('');

    const filteredPackages = tenantData?.packages?.filter((pkg: TravelPackage) =>
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    return (
        <div className="flex min-h-screen flex-col font-sans transition-colors duration-300">
            <Navbar
                title={tenantData?.title}
                color={tenantData?.color}
                backgroundColor={tenantData?.backgroundColor}
                isLoading={loading}
            />

            <main className="flex-1">
                <HeroSection
                    banner={tenantData?.banner}
                    color={tenantData?.color}
                    backgroundColor={tenantData?.backgroundColor}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    isLoading={loading}
                />

                <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
                    <PackagesGrid
                        packages={filteredPackages}
                        isLoading={loading}
                        color={tenantData?.color}
                        backgroundColor={tenantData?.backgroundColor}
                    />
                </div>

                {/* Dynamic Sections */}
                {tenantData?.sections?.map((section) => {
                    if (section.__component === "sections.testominal") {
                        return (
                            <TestimonialsSection
                                key={section.id}
                                data={section}
                                color={tenantData.color}
                                backgroundColor={tenantData.backgroundColor}
                            />
                        );
                    }
                    if (section.__component === "sections.faq") {
                        return (
                            <FaqSection
                                key={section.id}
                                data={section}
                                color={tenantData.color}
                                backgroundColor={tenantData.backgroundColor}
                            />
                        );
                    }
                    return null;
                })}
            </main>

            <Footer
                title={tenantData?.title}
                color={tenantData?.backgroundColor}
                backgroundColor={tenantData?.color}
                isLoading={loading}
            />
        </div>
    );
}
