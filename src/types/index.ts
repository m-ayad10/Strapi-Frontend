export interface ImageFormat {
    name: string;
    hash: string;
    ext: string;
    mime: string;
    path: string | null;
    width: number;
    height: number;
    size: number;
    url: string;
}

export interface Image {
    id: number;
    documentId: string;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
        thumbnail: ImageFormat;
        small?: ImageFormat;
        medium?: ImageFormat;
        large?: ImageFormat;
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface TestimonialItem {
    id: number;
    name: string;
    role: string;
    quote: string;
    image: Image | null;
}

export interface FaqItem {
    id: number;
    questions: string;
    answers: string;
}

export interface TestimonialSection {
    id: number;
    __component: "sections.testominal";
    title: string;
    testominals: TestimonialItem[];
}

export interface FaqSection {
    id: number;
    __component: "sections.faq";
    title: string;
    faqs: FaqItem[];
}

export type Section = TestimonialSection | FaqSection;

export interface TravelPackage {
    documentId?: string;
    id?: string;
    name: string;
    price: number;
    description: string;
    image: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface TenantData {
    documentId?: string;
    title: string;
    color: string;
    backgroundColor: string;
    banner: string;
    packages: TravelPackage[];
    sections: Section[];
}
