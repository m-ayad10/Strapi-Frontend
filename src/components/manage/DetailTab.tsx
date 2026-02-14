import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useTravel } from "@/context/TravelContext";
import { Upload, Loader2 } from "lucide-react";
import axios from 'axios';
import type { Media } from '@/types';
import { toast } from "sonner";

export function DetailTab() {
    const { tenantData, updateTenantData } = useTravel();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Local state for form handling to allow cancel/reset pattern if needed, 
    // but requirement says "Selected colors should update UI immediately".
    // So we might bind directly to context or use a local state that pushes to context on change.
    // Requirement also says "Save updates context state" which implies changes might be local first?
    // BUT "Selected colors should update UI immediately (CSS-like behavior)" suggests immediate context update OR 
    // local state is applied to the UI wrapper.
    // Given "Save updates context state", I'll use local state for the form, but if I want immediate UI feedback 
    // globally (like the navbar changing color as I pick), I'd need to update the context immediately.
    // However, "Save updates context state" strongly implies a commit phase.
    // Let's implement local state for the inputs, and maybe a "preview" mechanism or just strictly follow "Save updates context".
    // Rereading: "Selected colors should update UI immediately" - this likely means as I drag the color picker, the UI (Navbar etc) changes.
    // This conflicts with "Save updates context state" unless "Save" persists it to backend but Context is updated live?
    // OR "UI" refers to the preview within the form?
    // "All data for Manage page must come from context"
    // Let's stick to: Inputs update a local state. "Save" commits this local state to the Global Context (and backend).
    // To support "Immediate UI update" for colors *globally*, the Context needs to be updated.
    // If "Save" is for persistence, then maybe `updateTenantData` updates client state, and `save` (missing in context?) syncs to DB.
    // My Context has `updateTenantData` which sets state.
    // I will presume `updateTenantData` is the "Save" action for the Context (client-side) as requested by "Save updates context state".
    // So while editing, I should probably hold values in local state, and only call updateTenantData on Save.
    // BUT "Selected colors should update UI immediately" - I will interpret this as:
    // The inputs need to reflect changes immediately. If it implies Global UI changes, I'd need to update context.
    // Let's assume the safe path: Local state for form. On Change -> Update Local State. On Save -> Update Context.

    const [formData, setFormData] = useState({
        title: '',
        color: '',
        backgroundColor: '',
        banner: null as Media | File | null
    });

    useEffect(() => {
        if (tenantData) {
            setFormData({
                title: tenantData.title,
                color: tenantData.color,
                backgroundColor: tenantData.backgroundColor,
                banner: tenantData.banner
            });
        }
    }, [tenantData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData(prev => ({ ...prev, banner: file }));
        }
    };

    const handleSave = async () => {
        if (!tenantData?.documentId) return;

        // Validation
        if (!formData.title.trim()) {
            toast.error("Please enter a title");
            return;
        }

        if (!formData.banner) {
            toast.error("Please select a banner image");
            return;
        }

        setIsSaving(true);
        try {
            const data = new FormData();
            data.append('title', formData.title.trim());
            data.append('color', formData.color);
            data.append('backgroundColor', formData.backgroundColor);

            if (formData.banner instanceof File) {
                data.append('banner', formData.banner);
            }

            const response = await axios.patch(
                `${import.meta.env.VITE_API_URL}/details/${tenantData.documentId}`,
                data,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            updateTenantData(response.data);
            setIsEditing(false);
            toast.success("Settings updated successfully");
        } catch (error) {
            console.error('Failed to update tenant details:', error);
            toast.error("Failed to update settings");
            if (import.meta.env.MODE === 'development') {
                updateTenantData(formData as any);
                setIsEditing(false);
            }
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        if (tenantData) {
            setFormData({
                title: tenantData.title,
                color: tenantData.color,
                backgroundColor: tenantData.backgroundColor,
                banner: tenantData.banner
            });
        }
        setIsEditing(false);
    }

    return (
        <div className="flex items-center justify-center p-6 min-h-[calc(100vh-200px)]">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle>Tenant Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    {/* Name */}
                    <div className="space-y-2">
                        <Label htmlFor="title" style={{ color: tenantData?.color }}>Title</Label>
                        <Input
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            disabled={!isEditing}
                            className=""
                        />
                    </div>

                    {/* Colors */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="color" style={{ color: tenantData?.color }}>Text Color</Label>
                            <div className="flex gap-2 items-center">
                                <Input
                                    id="color"
                                    name="color"
                                    type="color"
                                    value={formData?.color}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-12 h-12 p-1 cursor-pointer"
                                />
                                <span className="text-sm text-slate-500">{formData.color}</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="backgroundColor" style={{ color: tenantData?.color }}>Background Color</Label>
                            <div className="flex gap-2 items-center">
                                <Input
                                    id="backgroundColor"
                                    name="backgroundColor"
                                    type="color"
                                    value={formData?.backgroundColor}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="w-12 h-12 p-1 cursor-pointer"
                                />
                                <span className="text-sm text-slate-500">{formData.backgroundColor}</span>
                            </div>
                        </div>
                    </div>

                    {/* Banner */}
                    <div className="space-y-2">
                        <Label style={{ color: tenantData?.color }}>Banner Image</Label>
                        <div className="rounded-md border p-4">
                            {formData.banner ? (
                                <div className="space-y-4">
                                    <div className="relative aspect-video w-full overflow-hidden rounded-md border text-slate-500 flex items-center justify-center">
                                        <img
                                            src={formData.banner instanceof File ? URL.createObjectURL(formData.banner) : formData.banner?.url}
                                            alt="Banner Preview"
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    {isEditing && (
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                className="cursor-pointer"
                                            />
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-slate-500">
                                    <p>Please select image</p>
                                    {isEditing && (
                                        <div className="mt-4">
                                            <Label htmlFor="banner-upload" className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border rounded hover:bg-slate-50">
                                                <Upload className="h-4 w-4" /> Import Image
                                            </Label>
                                            <Input
                                                id="banner-upload"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                className="hidden"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-2 pt-4">
                        {isEditing ? (
                            <>
                                <Button
                                    variant="outline"
                                    onClick={handleCancel}
                                    disabled={isSaving}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                >
                                    {isSaving ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Saving...
                                        </>
                                    ) : 'Save'}
                                </Button>
                            </>
                        ) : (
                            <Button onClick={() => setIsEditing(true)}>Edit</Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
