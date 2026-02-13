import { useState } from 'react';
import { TestimonialsComponent } from "@/components/manage/TestimonialsComponent";
import { FaqsComponent } from "@/components/manage/FaqsComponent";
import { useTravel } from "@/context/TravelContext";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import type { Section } from "@/types";

export function ComponentsTab() {
    const { tenantData, updateTenantData } = useTravel();
    const [localSections, setLocalSections] = useState<Section[]>([]);

    // Combine sections from API and locally correctly added sections
    // const effectiveSections = [...(tenantData?.sections || []), ...localSections]; 
    // Wait, if I add it locally, I probably want to render the component as if it's there.
    // However, the component itself handles "Save".
    // If I just render <TestimonialsComponent /> without initialData, it shows empty state.

    const sections = tenantData?.sections || [];
    const hasTestimonials = sections.some(s => s.__component === "sections.testominal") || localSections.some(s => s.__component === "sections.testominal");
    const hasFaqs = sections.some(s => s.__component === "sections.faq") || localSections.some(s => s.__component === "sections.faq");

    const handleAddSection = (type: "sections.testominal" | "sections.faq") => {
        // We can just add a placeholder to localSections to trigger rendering
        // The component itself will handle the creation/saving logic
        if (type === "sections.testominal") {
            setLocalSections(prev => [...prev, { __component: "sections.testominal", id: -1, title: "Testimonials", testominals: [] }]);
        } else if (type === "sections.faq") {
            setLocalSections(prev => [...prev, { __component: "sections.faq", id: -1, title: "FAQ", faqs: [] }]);
        }
    };

    const handleDeleteApiSection = (id: number) => {
        if (!tenantData) return;
        const updatedSections = tenantData.sections.filter(s => s.id !== id);
        updateTenantData({ sections: updatedSections });
    };

    const handleDeleteLocalSection = (index: number) => {
        setLocalSections(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-8 pb-8">
            <section>
                <div className="mb-4">
                    <h2 className="text-2xl font-bold tracking-tight">Components</h2>
                    <p className="text-muted-foreground">
                        Manage your homepage components here.
                    </p>
                </div>

                <div className="space-y-8">
                    {/* Render existing sections from API */}
                    {sections.map((section) => {
                        if (section.__component === "sections.testominal") {
                            return (
                                <TestimonialsComponent
                                    key={`api-${section.id}`}
                                    initialData={section}
                                    onDelete={() => handleDeleteApiSection(section.id)}
                                />
                            );
                        }
                        if (section.__component === "sections.faq") {
                            return (
                                <FaqsComponent
                                    key={`api-${section.id}`}
                                    initialData={section}
                                    onDelete={() => handleDeleteApiSection(section.id)}
                                />
                            );
                        }
                        return null;
                    })}

                    {/* Render locally added sections */}
                    {localSections.map((section, index) => {
                        if (section.__component === "sections.testominal") {
                            return (
                                <TestimonialsComponent
                                    key={`local-${index}`}
                                    onDelete={() => handleDeleteLocalSection(index)}
                                // No initialData, so it defaults to empty/new
                                />
                            );
                        }
                        if (section.__component === "sections.faq") {
                            return (
                                <FaqsComponent
                                    key={`local-${index}`}
                                    onDelete={() => handleDeleteLocalSection(index)}
                                // No initialData, so it defaults to empty/new
                                />
                            );
                        }
                        return null;
                    })}
                </div>

                {/* Add Section Buttons */}
                <div className="mt-8 flex gap-4 text-center">
                    {!hasTestimonials && (
                        <Button
                            variant="outline"
                            className="h-auto py-4 border-dashed border-2 flex flex-col gap-2 hover:border-primary hover:text-primary"
                            onClick={() => handleAddSection("sections.testominal")}
                        >
                            <PlusCircle className="h-6 w-6" />
                            <span>Add Testimonials Section</span>
                        </Button>
                    )}

                    {!hasFaqs && (
                        <Button
                            variant="outline"
                            className="h-auto py-4 border-dashed border-2 flex flex-col gap-2 hover:border-primary hover:text-primary"
                            onClick={() => handleAddSection("sections.faq")}
                        >
                            <PlusCircle className="h-6 w-6" />
                            <span>Add FAQs Section</span>
                        </Button>
                    )}
                </div>
            </section>
        </div>
    );
}
