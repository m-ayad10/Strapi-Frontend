import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import type { TestimonialSection } from "@/types";

interface TestimonialsSectionProps {
    data: TestimonialSection;
    color?: string;
    backgroundColor?: string;
}

export function TestimonialsSection({ data, color }: TestimonialsSectionProps) {
    if (!data.testominals || data.testominals.length === 0) return null;

    return (
        <section className="py-16 bg-slate-50">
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

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {data.testominals.map((testimonial) => (
                        <Card key={testimonial.id} className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
                            <CardContent className="p-8 flex flex-col items-center text-center h-full">
                                <div className="mb-6 relative">
                                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-sm">
                                        <img
                                            src={testimonial.image?.url || "https://images.unsplash.com/photo-1511367461989-f85a21fda167"}
                                            alt={testimonial.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div
                                        className="absolute -bottom-2 -right-2 bg-white rounded-full p-1.5 shadow-sm"
                                        style={{ color: color }}
                                    >
                                        <Quote className="w-4 h-4" />
                                    </div>
                                </div>

                                <blockquote className="text-slate-600 mb-6 grow italic">
                                    "{testimonial.quote}"
                                </blockquote>

                                <div className="mt-auto">
                                    <h4 className="font-bold text-lg text-slate-900">{testimonial.name}</h4>
                                    <p className="text-sm text-slate-500 font-medium">{testimonial.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
