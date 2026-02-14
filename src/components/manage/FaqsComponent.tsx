import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit2, Save, Loader2 } from "lucide-react";
import type { FaqSection } from '@/types';
import { useTravel } from '@/context/TravelContext';
import { toast } from "sonner";


interface Faq {
    id: number | string;
    question: string;
    answer: string;
}

interface FaqsComponentProps {
    initialData?: FaqSection;
    onDelete?: () => void;
}

export function FaqsComponent({ initialData, onDelete }: FaqsComponentProps) {
    const { replaceFaqSection, deleteSection } = useTravel();
    const [title, setTitle] = useState("Frequently Asked Questions");
    const [faqs, setFaqs] = useState<Faq[]>([]);
    const [isEditing, setIsEditing] = useState(!initialData);
    const [isSaving, setIsSaving] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            const formattedFaqs: Faq[] = initialData.faqs.map(f => ({
                id: f.id,
                question: f.questions,
                answer: f.answers
            }));
            setFaqs(formattedFaqs);
            setIsEditing(false);
        } else {
            setIsEditing(true);
        }
    }, [initialData]);

    const handleAddFaq = () => {
        setFaqs([
            ...faqs,
            {
                id: crypto.randomUUID(),
                question: '',
                answer: ''
            }
        ]);
    };

    const handleRemoveFaq = (id: number | string) => {
        setFaqs(faqs.filter(f => f.id !== id));
    };

    const handleUpdateFaq = (id: number | string, field: keyof Faq, value: string) => {
        setFaqs(faqs.map(f =>
            f.id === id ? { ...f, [field]: value } : f
        ));
    };

    const handleSave = async () => {
        // Validation
        if (!title.trim()) {
            toast.error("Please enter a section title");
            return;
        }

        if (faqs.length === 0) {
            toast.error("Please add at least one FAQ");
            return;
        }

        const invalidFaq = faqs.find(f => !f.question.trim() || !f.answer.trim());
        if (invalidFaq) {
            toast.error("Please fill in all FAQ questions and answers");
            return;
        }

        setIsSaving(true);
        try {
            const payload = {
                title: title.trim(),
                faqs: faqs.map(f => ({
                    questions: f.question.trim(),
                    answers: f.answer.trim()
                }))
            };
            await replaceFaqSection(payload);
            setIsEditing(false);
            toast.success("FAQs updated successfully");
        } catch (err) {
            console.error(err);
            toast.error("Failed to update FAQs");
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
            await deleteSection('faq');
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
                        <Button onClick={handleSave} disabled={isSaving || faqs.length === 0} size="sm" className="gap-2">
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
            <CardContent className="space-y-4">
                {faqs.map((faq) => (
                    <Card key={faq.id} className="relative group overflow-hidden border-slate-200 bg-slate-50/50">
                        {isEditing && (
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                <Button
                                    variant="destructive"
                                    size="icon"
                                    className="h-8 w-8 rounded-full shadow-sm"
                                    onClick={() => handleRemoveFaq(faq.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                        <CardContent className="p-4 space-y-4">
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold text-muted-foreground uppercase">Question</Label>
                                <Input
                                    value={faq.question}
                                    onChange={(e) => handleUpdateFaq(faq.id, 'question', e.target.value)}
                                    disabled={!isEditing}
                                    placeholder="Enter question..."
                                    className="font-medium"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-semibold text-muted-foreground uppercase">Answer</Label>
                                <Textarea
                                    value={faq.answer}
                                    onChange={(e) => handleUpdateFaq(faq.id, 'answer', e.target.value)}
                                    disabled={!isEditing}
                                    placeholder="Enter answer..."
                                    className="min-h-[80px] resize-y bg-white"
                                />
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {isEditing && (
                    <Button
                        variant="outline"
                        className="w-full border-dashed border-2 py-8 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground hover:border-primary/50"
                        onClick={handleAddFaq}
                    >
                        <Plus className="h-4 w-4" />
                        <span>Add FAQ</span>
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
