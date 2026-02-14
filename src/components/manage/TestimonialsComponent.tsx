import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit2, Save, Loader2, Upload } from "lucide-react";
import type { TestimonialSection } from '@/types';
import { useTravel } from '@/context/TravelContext';
import { toast } from "sonner";

interface Testimonial {
    id: number | string;
    name: string;
    role: string;
    quote: string;
    image: File | number | null;
    imageUrl?: string;
}

interface TestimonialsComponentProps {
    initialData?: TestimonialSection;
    onDelete?: () => void;
}

export function TestimonialsComponent({ initialData, onDelete }: TestimonialsComponentProps) {
    const { replaceTestimonialSection, deleteSection } = useTravel();
    const [title, setTitle] = useState("What Our Clients Say");
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [isEditing, setIsEditing] = useState(!initialData);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            const formattedTestimonials: Testimonial[] = initialData.testominals.map(t => ({
                id: t.id,
                name: t.name,
                role: t.role,
                quote: t.quote,
                image: t.image?.id || null,
                imageUrl: t.image?.url ? `${t.image.url}` : undefined
            }));
            setTestimonials(formattedTestimonials);
            setIsEditing(false);
        } else {
            setIsEditing(true);
        }
    }, [initialData]);

    const handleAddTestimonial = () => {
        setTestimonials([
            ...testimonials,
            {
                id: crypto.randomUUID(),
                name: '',
                role: '',
                quote: '',
                image: null
            }
        ]);
    };

    const handleRemoveTestimonial = (id: number | string) => {
        setTestimonials(testimonials.filter(t => t.id !== id));
    };

    const updateField = (id: number | string, field: keyof Testimonial, value: any) => {
        setTestimonials(prev => prev.map(t =>
            t.id === id ? { ...t, [field]: value } : t
        ));
    };

    const handleImageChange = (id: number | string, file: File | undefined) => {
        if (file) {
            updateField(id, 'image', file);
            updateField(id, 'imageUrl', URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        // Validation
        if (!title.trim()) {
            toast.error("Please enter a section title");
            return;
        }

        if (testimonials.length === 0) {
            toast.error("Please add at least one testimonial");
            return;
        }

        const invalidTestimonial = testimonials.find(t =>
            !t.name.trim() || !t.role.trim() || !t.quote.trim() || !t.image
        );

        if (invalidTestimonial) {
            toast.error("Please fill in all testimonial fields and ensure each has an image");
            return;
        }

        setIsSaving(true);
        try {
            const formData = new FormData();
            formData.append('title', title.trim());

            const testimonialData = testimonials.map(t => {
                const isNewImage = t.image instanceof File;
                return {
                    name: t.name.trim(),
                    role: t.role.trim(),
                    quote: t.quote.trim(),
                    image: isNewImage ? null : t.image
                };
            });

            formData.append('testimonials', JSON.stringify(testimonialData));

            testimonials.forEach(t => {
                if (t.image instanceof File) {
                    formData.append('images', t.image);
                }
            });

            await replaceTestimonialSection(formData);
            setIsEditing(false);
            toast.success("Testimonials updated successfully");
        } catch (err) {
            console.error(err);
            toast.error("Failed to update testimonials");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!initialData) {
            if (onDelete) onDelete();
            return;
        }

        if (!confirm('Are you sure you want to delete this section?')) return;

        setIsDeleting(true);
        try {
            await deleteSection('testimonial');
        } catch (err) {
            console.error(err);
        } finally {
            setIsDeleting(false);
        }
    };
    return (
        <Card className="rounded-xl shadow-sm border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <div className="space-y-1 w-full max-w-md">
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Section Title</Label>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        disabled={!isEditing}
                        className="font-semibold text-lg h-auto py-2"
                        placeholder="Enter section title..."
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    </Button>
                    {isEditing ? (
                        <Button onClick={handleSave} disabled={isSaving || testimonials.length === 0} size="sm" className="gap-2">
                            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            Save
                        </Button>
                    ) : (
                        <Button onClick={() => setIsEditing(true)} variant="outline" size="sm" className="gap-2">
                            <Edit2 className="h-4 w-4" />
                            Edit
                        </Button>
                    )}
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.id} className="relative group overflow-hidden border-slate-200 bg-slate-50/50">
                            {isEditing && (
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        className="h-8 w-8 rounded-full shadow-sm"
                                        onClick={() => handleRemoveTestimonial(testimonial.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}
                            <CardContent className="p-4 space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative shrink-0 w-16 h-16 rounded-full bg-slate-200 overflow-hidden border">
                                        {testimonial.imageUrl ? (
                                            <img
                                                src={testimonial.imageUrl}
                                                alt={testimonial.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                                                <Upload className="h-6 w-6" />
                                            </div>
                                        )}
                                        {isEditing && (
                                            <Input
                                                type="file"
                                                accept="image/*"
                                                className="absolute inset-0 opacity-0 cursor-pointer z-20"
                                                onChange={(e) => handleImageChange(testimonial.id, e.target.files?.[0])}
                                            />
                                        )}
                                    </div>
                                    <div className="space-y-2 flex-1 min-w-0">
                                        <div>
                                            <Label className="sr-only">Name</Label>
                                            <Input
                                                value={testimonial.name}
                                                onChange={(e) => updateField(testimonial.id, 'name', e.target.value)}
                                                disabled={!isEditing}
                                                placeholder="Client Name"
                                                className="h-8 text-sm font-medium"
                                            />
                                        </div>
                                        <div>
                                            <Label className="sr-only">Role</Label>
                                            <Input
                                                value={testimonial.role}
                                                onChange={(e) => updateField(testimonial.id, 'role', e.target.value)}
                                                disabled={!isEditing}
                                                placeholder="Role / Job Title"
                                                className="h-8 text-xs text-muted-foreground"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <Label className="sr-only">Quote</Label>
                                    <Textarea
                                        value={testimonial.quote}
                                        onChange={(e) => updateField(testimonial.id, 'quote', e.target.value)}
                                        disabled={!isEditing}
                                        placeholder="Testimonial quote..."
                                        className="min-h-[100px] max-h-[100px] overflow-y-auto text-sm resize-none bg-white"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    ))}

                    {isEditing && (
                        <Button
                            variant="outline"
                            className="h-full min-h-[200px] border-dashed border-2 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground hover:border-primary/50"
                            onClick={handleAddTestimonial}
                        >
                            <Plus className="h-8 w-8" />
                            <span>Add Testimonial</span>
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
