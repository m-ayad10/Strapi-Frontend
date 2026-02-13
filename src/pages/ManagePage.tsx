import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DetailTab } from "@/components/manage/DetailTab";
import { PackagesTab } from "@/components/manage/PackagesTab";
import { ComponentsTab } from "@/components/manage/ComponentsTab";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer"; // Assuming Footer exists
import { useTravel } from "@/context/TravelContext";

export function ManagePage() {
    const { tenantData, loading } = useTravel();

    return (
        <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
            <Navbar
                title={tenantData?.title}
                color={tenantData?.color}
                backgroundColor={tenantData?.backgroundColor}
                isLoading={loading}
            />

            <main className="flex-1 container mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Tabs defaultValue="detail" className="space-y-6">
                    <div className="flex justify-center">
                        <TabsList className="grid w-full max-w-[600px] grid-cols-3">
                            <TabsTrigger value="detail">Detail</TabsTrigger>
                            <TabsTrigger value="packages">Packages</TabsTrigger>
                            <TabsTrigger value="components">Components</TabsTrigger>
                        </TabsList>
                    </div>

                    <TabsContent value="detail" className="focus-visible:outline-none focus-visible:ring-0">
                        <DetailTab />
                    </TabsContent>

                    <TabsContent value="packages" className="focus-visible:outline-none focus-visible:ring-0">
                        <PackagesTab />
                    </TabsContent>

                    <TabsContent value="components" className="focus-visible:outline-none focus-visible:ring-0">
                        <ComponentsTab />
                    </TabsContent>
                </Tabs>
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
