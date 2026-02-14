import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import axios from 'axios';
import type { TenantData, TravelPackage } from '@/types';

interface TravelContextType {
    tenantData: TenantData | null;
    loading: boolean;
    error: string | null;
    fetchTenantData: () => Promise<void>;
    updateTenantData: (data: Partial<TenantData>) => void;
    addPackage: (pkg: TravelPackage) => void;
    updatePackage: (pkg: TravelPackage) => void;
    deletePackage: (id: string) => void;
    replaceFaqSection: (data: { title: string, faqs: { questions: string, answers: string }[] }) => Promise<void>;
    replaceTestimonialSection: (formData: FormData) => Promise<void>;
    deleteSection: (type: 'faq' | 'testimonial') => Promise<void>;
    reorderSections: (newOrder: string[]) => Promise<void>;
}

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export const TravelProvider = ({ children }: { children: ReactNode }) => {
    const [tenantData, setTenantData] = useState<TenantData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTenantData = async () => {
        try {
            setLoading(true);
            const host = window.location.host || `${window.location.hostname}:${window.location.port}`;
            const response = await axios.get<TenantData>(`${import.meta.env.VITE_API_URL}/tenant/${host}`);
            setTenantData(response.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching tenant data:', err);
            setError('Failed to fetch tenant data. Using fallback data.');

            // Fallback data omitted for brevity in this replace call if possible, 
            // but I should keep it to ensure the file remains functional.
            setTenantData({
                title: 'Travel Booking',
                color: '#2563eb',
                backgroundColor: '#f8fafc',
                banner: { id: 0, url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828' },
                packages: [],
                sections: []
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTenantData();
    }, []);

    const updateTenantData = (data: Partial<TenantData>) => {
        setTenantData(prev => prev ? { ...prev, ...data } : null);
    };

    const addPackage = (pkg: TravelPackage) => {
        setTenantData(prev => {
            if (!prev) return null;
            return {
                ...prev,
                packages: [...prev.packages, pkg]
            };
        });
    };

    const updatePackage = (updatedPkg: TravelPackage) => {
        setTenantData(prev => {
            if (!prev) return null;
            return {
                ...prev,
                packages: prev.packages.map(pkg =>
                    (pkg.documentId === updatedPkg.documentId || pkg.id === updatedPkg.id) ? updatedPkg : pkg
                )
            };
        });
    };

    const deletePackage = (id: string) => {
        setTenantData(prev => {
            if (!prev) return null;
            return {
                ...prev,
                packages: prev.packages.filter(pkg => pkg.documentId !== id && pkg.id !== id)
            };
        });
    };

    const replaceFaqSection = async (data: { title: string, faqs: { questions: string, answers: string }[] }) => {
        if (!tenantData) return;
        const host = window.location.host || `${window.location.hostname}:${window.location.port}`;
        try {
            const response = await axios.patch(`${import.meta.env.VITE_API_URL}/sections/${host}/faq`, data);
            console.log(response.data);
            setTenantData(response.data);
        } catch (err) {
            console.error('Error replacing FAQ section:', err);
            throw err;
        }
    };

    const replaceTestimonialSection = async (formData: FormData) => {
        if (!tenantData) return;
        const host = window.location.host || `${window.location.hostname}:${window.location.port}`;
        try {
            const response = await axios.patch(`${import.meta.env.VITE_API_URL}/sections/${host}/testimonial`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setTenantData(response.data);
        } catch (err) {
            console.error('Error replacing Testimonial section:', err);
            throw err;
        }
    };

    const deleteSection = async (type: 'faq' | 'testimonial') => {
        if (!tenantData) return;
        const host = window.location.host || `${window.location.hostname}:${window.location.port}`;
        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/sections/${host}/${type}`);
            setTenantData(prev => {
                if (!prev) return null;
                return {
                    ...prev,
                    sections: prev.sections.filter(s => {
                        if (type === 'faq') return s.__component !== 'sections.faq';
                        if (type === 'testimonial') return s.__component !== 'sections.testominal';
                        return true;
                    })
                };
            });
        } catch (err) {
            console.error(`Error deleting ${type} section:`, err);
            throw err;
        }
    };

    const reorderSections = async (newOrder: string[]) => {
        if (!tenantData) return;
        const host = window.location.host || `${window.location.hostname}:${window.location.port}`;

        try {
            const payload = {
                sections: newOrder.map(comp => ({ __component: comp }))
            };

            await axios.patch(`${import.meta.env.VITE_API_URL}/sections/${host}/sections`, payload);

            // Optimistically update local state or re-fetch?
            // The prompt says "Change the order in the array to see the sections swap places."
            // Simple approach: Re-fetch or manually reorder local state.
            // Let's manually reorder based on the input to be snappy.

            setTenantData(prev => {
                if (!prev) return null;

                // Sort the existing sections based on the newOrder array
                const sortedSections = [...prev.sections].sort((a, b) => {
                    const indexA = newOrder.indexOf(a.__component);
                    const indexB = newOrder.indexOf(b.__component);
                    return indexA - indexB;
                });

                return {
                    ...prev,
                    sections: sortedSections
                };
            });

        } catch (err) {
            console.error('Error reordering sections:', err);
            throw err;
        }
    };

    return (
        <TravelContext.Provider value={{
            tenantData,
            loading,
            error,
            fetchTenantData,
            updateTenantData,
            addPackage,
            updatePackage,
            deletePackage,
            replaceFaqSection,
            replaceTestimonialSection,
            deleteSection,
            reorderSections
        }}>
            {children}
        </TravelContext.Provider>
    );
};

export const useTravel = () => {
    const context = useContext(TravelContext);
    if (context === undefined) {
        throw new Error('useTravel must be used within a TravelProvider');
    }
    return context;
};
