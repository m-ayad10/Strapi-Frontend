import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Edit2, Save, Loader2 } from "lucide-react";
import type { FaqSection } from '@/types';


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
    const [title, setTitle] = useState("Frequently Asked Questions");
    const [faqs, setFaqs] = useState<Faq[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            const formattedFaqs: Faq[] = initialData.faqs.map(f => ({
                id: f.id,
                question: f.questions, // Note: API returns 'questions' (plural) as per user provided log
                answer: f.answers      // Note: API returns 'answers' (plural) as per user provided log
            }));
            setFaqs(formattedFaqs);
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
        setIsSaving(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSaving(false);
        setIsEditing(false);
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
                    {onDelete && (
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={onDelete}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    )}
                    {isEditing ? (
                        <Button onClick={handleSave} disabled={isSaving} size="sm" className="gap-2">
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
