import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Plus, Loader2, AlertTriangle } from "lucide-react";
import { useTravel } from "@/context/TravelContext";
import { PackageModal } from "./PackageModal";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose
} from "@/components/ui/dialog";
import type { TravelPackage } from "@/types";

import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import axios from 'axios';

export function PackagesTab() {
    const { tenantData, deletePackage } = useTravel();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPackage, setEditingPackage] = useState<TravelPackage | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [packageToDelete, setPackageToDelete] = useState<TravelPackage | null>(null);

    const handleCreate = () => {
        setEditingPackage(null);
        setIsModalOpen(true);
    };

    const handleEdit = (pkg: TravelPackage) => {
        setEditingPackage(pkg);
        setIsModalOpen(true);
    };

    const handleDelete = async () => {
        if (!packageToDelete) return;
        const id = packageToDelete.documentId || packageToDelete.id;
        if (!id) return;

        setDeletingId(id);
        const currentPackage = packageToDelete;
        setPackageToDelete(null); // Close modal

        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/packages/${id}`);
            deletePackage(id);
        } catch (error) {
            console.error('Failed to delete package:', error);
            if (import.meta.env.MODE === 'development') {
                deletePackage(id);
            }
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Packages</h2>
                <Button
                    onClick={handleCreate}
                    style={{ backgroundColor: tenantData?.color, color: tenantData?.backgroundColor }}
                >
                    <Plus className="mr-2 h-4 w-4" /> Create Package
                </Button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {tenantData?.packages?.map((pkg) => (
                    <Card key={pkg.documentId || pkg.id} className="overflow-hidden flex flex-col">
                        <div className="aspect-4/3 w-full overflow-hidden">
                            <img
                                src={pkg.image}
                                alt={pkg.name}
                                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                        </div>
                        <CardHeader>
                            <CardTitle className="line-clamp-1 text-xl">{pkg.name}</CardTitle>
                            <div className="text-lg font-bold" style={{ color: tenantData?.color }}>
                                ${pkg.price.toLocaleString()}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <CardDescription className="line-clamp-3">
                                {pkg.description}
                            </CardDescription>
                        </CardContent>
                        <CardFooter className="flex gap-2 p-4 border-t">
                            <Button
                                variant="outline"
                                className="flex-1"
                                onClick={() => handleEdit(pkg)}
                                disabled={deletingId === (pkg.documentId || pkg.id)}
                                style={{
                                    color: tenantData?.color,
                                    borderColor: tenantData?.color
                                }}
                            >
                                Edit
                            </Button>

                            <Button
                                variant="destructive"
                                className="flex-1"
                                onClick={() => setPackageToDelete(pkg)}
                                disabled={deletingId === (pkg.documentId || pkg.id)}
                            >
                                {deletingId === (pkg.documentId || pkg.id) ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Deleting...
                                    </>
                                ) : 'Delete'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <PackageModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                editingPackage={editingPackage}
            />

            <Dialog open={!!packageToDelete} onOpenChange={(open) => !open && setPackageToDelete(null)}>
                <DialogContent
                    className="sm:max-w-[425px] border-none shadow-2xl p-0 overflow-hidden"
                    style={{
                        backgroundColor: tenantData?.backgroundColor,
                        color: tenantData?.color,
                    }}
                >
                    <div className="p-8 space-y-6">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div
                                className="rounded-full p-4"
                                style={{ backgroundColor: tenantData?.color + '15' }}
                            >
                                <AlertTriangle
                                    className="h-8 w-8"
                                    style={{ color: tenantData?.color }}
                                />
                            </div>
                            <div className="space-y-2">
                                <DialogHeader>
                                    <DialogTitle
                                        className="text-2xl font-bold text-center"
                                        style={{ color: tenantData?.color }}
                                    >
                                        Delete Package?
                                    </DialogTitle>
                                </DialogHeader>
                                <DialogDescription className="text-base opacity-80 text-center">
                                    This will permanently remove <strong>{packageToDelete?.name}</strong>. This action cannot be undone.
                                </DialogDescription>
                            </div>
                        </div>
                        <DialogFooter className="sm:flex-col gap-3">
                            <Button
                                variant="destructive"
                                className="w-full h-12 text-base font-bold shadow-lg transition-transform active:scale-95"
                                onClick={handleDelete}
                                style={{
                                    backgroundColor: tenantData?.color,
                                    color: tenantData?.backgroundColor
                                }}
                            >
                                Yes, Delete Package
                            </Button>
                            <DialogClose asChild>
                                <Button
                                    variant="ghost"
                                    className="w-full h-12 text-base font-semibold opacity-70 hover:opacity-100 transition-opacity"
                                >
                                    No, Keep it
                                </Button>
                            </DialogClose>
                        </DialogFooter>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
