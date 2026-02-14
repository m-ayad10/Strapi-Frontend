import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { PlusCircle, Loader2, GripVertical, Check, X } from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { TestimonialsComponent } from "./TestimonialsComponent";
import { FaqsComponent } from "./FaqsComponent";
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function ComponentsTab() {
    const { tenantData, replaceTestimonialSection, replaceFaqSection, deleteSection, reorderSections } = useTravel();

    // State to act as optimistic UI for sections
    const [localSections, setLocalSections] = useState<any[]>([]);
    const [isReordering, setIsReordering] = useState(false);
    const [isSavingOrder, setIsSavingOrder] = useState(false);

    useEffect(() => {
        if (tenantData?.sections) {
            setLocalSections(tenantData.sections);
        }
    }, [tenantData]);

    const handleAddSection = async (type: "sections.testominal" | "sections.faq") => {
        if (isReordering) {
            toast.error("Please save or cancel reordering before adding sections.");
            return;
        }

        const newSection = {
            id: crypto.randomUUID(), // Temp ID
            __component: type,
            // Add default structure based on type
            ...(type === "sections.testominal" ? { title: "What Our Clients Say", testominals: [] } : {}),
            ...(type === "sections.faq" ? { title: "Frequently Asked Questions", faqs: [] } : {})
        };

        // UI Optimistic Update
        const updatedSections = [...localSections, newSection];
        setLocalSections(updatedSections);

        // API Call
        try {
            if (type === "sections.testominal") {
                const formData = new FormData();
                formData.append('title', "What Our Clients Say");
                formData.append('testimonials', JSON.stringify([]));
                await replaceTestimonialSection(formData);
            } else if (type === "sections.faq") {
                await replaceFaqSection({
                    title: "Frequently Asked Questions",
                    faqs: []
                });
            }
            toast.success("Section added successfully");
        } catch (error) {
            console.error("Failed to add section", error);
            toast.error("Failed to add section");
            // Revert on failure
            if (tenantData?.sections) {
                setLocalSections(tenantData.sections);
            } else {
                setLocalSections([]);
            }
        }
    };

    const handleDeleteSection = async (type: 'faq' | 'testimonial') => {
        // UI Optimistic Update
        const componentName = type === 'faq' ? 'sections.faq' : 'sections.testominal';
        setLocalSections(prev => prev.filter(s => s.__component !== componentName));

        // Actual Delete
        try {
            await deleteSection(type);
            toast.success("Section removed successfully");
        } catch (error) {
            console.error("Failed to delete section", error);
            toast.error("Failed to delete section");
            // Revert
            if (tenantData?.sections) setLocalSections(tenantData.sections);
        }
    };

    const handleDragEnd = (result: DropResult) => {
        if (!result.destination) return;

        const items = Array.from(localSections);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        setLocalSections(items);
    };

    const handleSaveOrder = async () => {
        setIsSavingOrder(true);
        try {
            const newOrder = localSections.map(s => s.__component);
            await reorderSections(newOrder);
            toast.success("Layout updated successfully");
            setIsReordering(false);
        } catch (error) {
            console.error("Failed to save order", error);
            toast.error("Failed to save layout order");
            // Revert
            if (tenantData?.sections) setLocalSections(tenantData.sections);
        } finally {
            setIsSavingOrder(false);
        }
    };

    const handleCancelOrder = () => {
        if (tenantData?.sections) {
            setLocalSections(tenantData.sections);
        }
        setIsReordering(false);
    };

    const hasTestimonials = localSections.some(s => s.__component === 'sections.testominal');
    const hasFaqs = localSections.some(s => s.__component === 'sections.faq');

    return (
        <div className="flex items-center justify-center p-6 min-h-[calc(100vh-200px)]">
            <section className="w-full max-w-4xl space-y-8">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Components</h2>
                        <p className="text-muted-foreground">
                            Manage and reorder your homepage components here.
                        </p>
                    </div>
                    <div>
                        {isReordering ? (
                            <div className="flex gap-2">
                                <Button variant="ghost" onClick={handleCancelOrder} disabled={isSavingOrder} size="sm">
                                    <X className="mr-2 h-4 w-4" /> Cancel
                                </Button>
                                <Button onClick={handleSaveOrder} disabled={isSavingOrder} size="sm">
                                    {isSavingOrder ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
                                    Save Order
                                </Button>
                            </div>
                        ) : (
                            <Button
                                variant="outline"
                                onClick={() => setIsReordering(true)}
                                disabled={localSections.length < 2}
                            >
                                Edit Order
                            </Button>
                        )}
                    </div>
                </div>

                <DragDropContext onDragEnd={handleDragEnd}>
                    <Droppable droppableId="sections">
                        {(provided) => (
                            <div
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                                className="space-y-6"
                            >
                                {localSections.map((section, index) => (
                                    <Draggable
                                        key={section.id || section.__component} // Fallback to component type if ID missing (shouldn't happen with real data)
                                        draggableId={String(section.id || section.__component)}
                                        index={index}
                                        isDragDisabled={!isReordering}
                                    >
                                        {(provided, snapshot) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                className={cn(
                                                    "transition-all",
                                                    isReordering && "ring-2 ring-primary/10 rounded-xl relative pl-10",
                                                    snapshot.isDragging && "scale-105 shadow-xl ring-primary z-50 bg-white opacity-90"
                                                )}
                                            >
                                                {isReordering && (
                                                    <div
                                                        {...provided.dragHandleProps}
                                                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 cursor-grab active:cursor-grabbing text-slate-400 hover:text-primary transition-colors"
                                                    >
                                                        <GripVertical className="h-6 w-6" />
                                                    </div>
                                                )}

                                                <div className={cn(isReordering && "pointer-events-none opacity-80")}>
                                                    {section.__component === 'sections.testominal' && (
                                                        <TestimonialsComponent
                                                            initialData={section}
                                                            onDelete={() => handleDeleteSection('testimonial')}
                                                        />
                                                    )}

                                                    {section.__component === 'sections.faq' && (
                                                        <FaqsComponent
                                                            initialData={section}
                                                            onDelete={() => handleDeleteSection('faq')}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </Draggable>
                                ))}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </DragDropContext>

                {/* Add Section Buttons - Only show if not reordering */}
                {!isReordering && (
                    <div className="mt-8 flex flex-col gap-4">
                        <div className='flex justify-center'>
                            {!hasTestimonials && (
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 border-dashed border-2 flex flex-col gap-2 hover:border-primary hover:text-primary w-full max-w-md"
                                    onClick={() => handleAddSection("sections.testominal")}
                                >
                                    <PlusCircle className="h-6 w-6" />
                                    <span>Add Testimonials Section</span>
                                </Button>
                            )}
                        </div>
                        <div className='flex justify-center'>
                            {!hasFaqs && (
                                <Button
                                    variant="outline"
                                    className="h-auto py-4 border-dashed border-2 flex flex-col gap-2 hover:border-primary hover:text-primary w-full max-w-md"
                                    onClick={() => handleAddSection("sections.faq")}
                                >
                                    <PlusCircle className="h-6 w-6" />
                                    <span>Add FAQs Section</span>
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
