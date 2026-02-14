import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";


interface PackageCardProps {
    title: string;
    image: { url: string } | null;
    price: number;
    description: string;
    color?: string;
    backgroundColor?: string;
}

export function PackageCard({ title, image, price, description, color, backgroundColor }: PackageCardProps) {
    const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price);

    return (
        <Card
            className="overflow-hidden shadow-md transition-shadow hover:shadow-lg h-full flex flex-col border-opacity-20"
            style={{
                borderColor: color ? `${color}40` : undefined,
                backgroundColor: backgroundColor
            }}
        >
            <div className="aspect-video w-full overflow-hidden">
                <img
                    src={image?.url}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                />
            </div>
            <CardHeader className="p-4">
                <div className="flex items-center justify-between gap-2">
                    <CardTitle
                        className="text-lg font-bold line-clamp-1 transition-colors group-hover:opacity-80"
                        style={{ color: color }}
                    >
                        {title}
                    </CardTitle>
                    <span className="text-lg font-bold whitespace-nowrap" style={{ color: color }}>
                        {formattedPrice}
                    </span>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1">
                <CardDescription style={{ color: color }} className="line-clamp-3 text-sm">
                    {description}
                </CardDescription>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button className="w-full" style={{ color: backgroundColor, backgroundColor: color, }}>
                    View Details
                </Button>
            </CardFooter>
        </Card>
    );
}
