export interface Media {
    id: number;
    url: string;
}

export interface TestimonialItem {
    id: number;
    name: string;
    role: string;
    quote: string;
    image: Media | null;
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
    image: Media | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface TenantData {
    documentId?: string;
    title: string;
    color: string;
    backgroundColor: string;
    banner: Media | null;
    packages: TravelPackage[];
    sections: Section[];
}
