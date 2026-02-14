import { useState, useEffect } from 'react';
import axios from 'axios';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import type { TravelPackage } from "@/types";
import { useTravel } from "@/context/TravelContext";
import { toast } from "sonner";

interface PackageModalProps {
    isOpen: boolean;
    onClose: () => void;
    editingPackage?: TravelPackage | null;
}

export function PackageModal({ isOpen, onClose, editingPackage }: PackageModalProps) {
    const { addPackage, updatePackage, tenantData } = useTravel();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: null as File | null
    });
    // For previewing existing image
    const [previewImage, setPreviewImage] = useState<string>('');

    useEffect(() => {
        if (editingPackage) {
            setFormData({
                name: editingPackage.name,
                price: editingPackage.price.toString(),
                description: editingPackage.description,
                image: null
            });
            setPreviewImage(editingPackage.image?.url || '');
        } else {
            setFormData({
                name: '',
                price: '',
                description: '',
                image: null
            });
            setPreviewImage('');
        }
    }, [editingPackage, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData(prev => ({ ...prev, image: file }));
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.name.trim()) {
            toast.error("Please enter a package name");
            return;
        }

        const priceNum = Number(formData.price);
        if (isNaN(priceNum) || priceNum <= 0) {
            toast.error("Please enter a valid price greater than 0");
            return;
        }

        if (!formData.description.trim()) {
            toast.error("Please enter a description");
            return;
        }

        if (!editingPackage && !formData.image) {
            toast.error("Please select an image for the package");
            return;
        }

        setIsLoading(true);

        try {
            const data = new FormData();
            data.append('name', formData.name.trim());
            data.append('price', priceNum.toString()); // Sending as string, backend parses? prompt says "price is number" in POST Swedish desc.
            // Requirement says: "price is number" for Sweden post. 
            // FormData usually sends strings. If backend expects a real JSON number in a mixed body, that's different.
            // But user says: "send name, description, price is number, detail as tenantData.documentId, image as file."
            // I'll append the string representation.
            data.append('description', formData.description.trim());

            if (formData.image) {
                data.append('image', formData.image);
            }

            if (!editingPackage) {
                // For new package, associate with tenant
                if (tenantData?.documentId) {
                    data.append('detail', tenantData.documentId);
                }
            }

            let response;
            if (editingPackage) {
                const id = editingPackage.documentId || editingPackage.id;
                response = await axios.patch(`${import.meta.env.VITE_API_URL}/packages/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                updatePackage(response.data);
                toast.success("Package updated successfully");
            } else {
                // Create: POST http://localhost:3000/packages
                response = await axios.post(`${import.meta.env.VITE_API_URL}/packages`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                addPackage(response.data);
                toast.success("Package created successfully");
            }
            onClose();
        } catch (error) {
            console.error('Error saving package:', error);
            toast.error("Failed to save package");
            // Manual fallback if server fails in dev
            if (import.meta.env.MODE === 'development') {
                const mockPkg: TravelPackage = {
                    id: editingPackage?.id || Math.random().toString(),
                    documentId: editingPackage?.documentId || Math.random().toString(),
                    name: formData.name,
                    price: Number(formData.price),
                    description: formData.description,
                    image: { id: 0, url: previewImage || 'https://via.placeholder.com/600' }
                };
                if (editingPackage) updatePackage(mockPkg);
                else addPackage(mockPkg);
                onClose();
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent
                className="max-h-[90vh] overflow-y-auto sm:max-w-[425px]"
                style={{
                    backgroundColor: tenantData?.backgroundColor,
                    color: tenantData?.color
                }}
            >
                <DialogHeader>
                    <DialogTitle style={{ color: tenantData?.color }}>
                        {editingPackage ? 'Edit Package' : 'Create Package'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" style={{ color: tenantData?.color }}>Name</Label>
                        <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{
                                color: tenantData?.color,
                                borderColor: tenantData?.color ? `${tenantData.color}40` : undefined // 25% opacity
                            }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="price" style={{ color: tenantData?.color }}>Price</Label>
                        <Input
                            id="price"
                            name="price"
                            type="number"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            style={{
                                color: tenantData?.color,
                                borderColor: tenantData?.color ? `${tenantData.color}40` : undefined
                            }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description" style={{ color: tenantData?.color }}>Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            style={{
                                color: tenantData?.color,
                                borderColor: tenantData?.color ? `${tenantData.color}40` : undefined
                            }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image" style={{ color: tenantData?.color }}>Image</Label>
                        <Input
                            id="image"
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            required={!editingPackage}
                            style={{
                                color: tenantData?.color,
                                borderColor: tenantData?.color ? `${tenantData.color}40` : undefined
                            }}
                        />
                        {previewImage && (
                            <div className="relative aspect-video w-full overflow-hidden rounded-md border mt-2">
                                <img src={previewImage} alt="Preview" className="object-cover w-full h-full" />
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isLoading}
                            style={{
                                color: tenantData?.color,
                                borderColor: tenantData?.color,
                                backgroundColor: 'transparent'
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isLoading}
                            style={{
                                backgroundColor: tenantData?.color,
                                color: tenantData?.backgroundColor
                            }}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    {editingPackage ? 'Saving...' : 'Creating...'}
                                </>
                            ) : (
                                editingPackage ? 'Save Changes' : 'Submit'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
