import type { FaqSection } from "@/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

interface FaqSectionProps {
    data: FaqSection;
    color?: string;
    backgroundColor?: string;
}

export function FaqSection({ data, color }: FaqSectionProps) {
    if (!data.faqs || data.faqs.length === 0) return null;

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2
                        className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
                        style={{ color: color }}
                    >
                        {data.title}
                    </h2>
                    <div className="h-1 w-20 bg-primary mx-auto rounded-full opacity-20" style={{ backgroundColor: color }} />
                </div>

                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {data.faqs.map((faq, index) => (
                            <AccordionItem key={faq.id} value={`item-${index}`} className="border-b-slate-200">
                                <AccordionTrigger className="text-left font-medium text-lg hover:no-underline hover:text-primary transition-colors py-6">
                                    {faq.questions}
                                </AccordionTrigger>
                                <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-base">
                                    {faq.answers}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
