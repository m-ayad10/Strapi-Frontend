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
            // In a real app, this would be the actual endpoint. Using localhost as requested.
            // Note: The prompt mentioned http://localhost:3000/packages/:${window.host} for POST
            // But for initial load we likely still want the tenant data.
            // Assuming the existing endpoint http://localhost:3000/tenant/${host} is correct for fetching.

            const response = await axios.get<TenantData>(`${import.meta.env.VITE_API_URL}/tenant/${host}`);
            setTenantData(response.data);
            console.log(response.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching tenant data:', err);
            setError('Failed to fetch tenant data. Using fallback data.');

            // Fallback data
            setTenantData({
                title: 'Travel Booking',
                color: '#2563eb',
                backgroundColor: '#f8fafc',
                banner: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
                packages: [
                    {
                        documentId: '1',
                        name: 'Spain Expedition',
                        price: 100000,
                        description: 'Experience the magic of Spain with expert guides and premium accommodation.',
                        image: 'https://images.unsplash.com/photo-1512476531666-eb8226b5c39b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
                    },
                    {
                        documentId: '2',
                        name: 'German Culture Tour',
                        price: 500000,
                        description: 'Dive deep into German history, beer culture, and automotive excellence.',
                        image: 'https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
                    },
                    {
                        documentId: '3',
                        name: 'Swiss Alps Adventure',
                        price: 219900,
                        description: 'Ski or hike under the shadow of the Matterhorn in this premium alpine experience.',
                        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
                    },
                ],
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

    return (
        <TravelContext.Provider value={{
            tenantData,
            loading,
            error,
            fetchTenantData,
            updateTenantData,
            addPackage,
            updatePackage,
            deletePackage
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
