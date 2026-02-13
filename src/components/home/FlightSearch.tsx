import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Calendar, Users, Search } from "lucide-react";

interface FlightSearchProps {
    color?: string;
    backgroundColor?: string;
    searchQuery?: string;
    setSearchQuery?: (query: string) => void;
}

export function FlightSearch({ color, backgroundColor, searchQuery, setSearchQuery }: FlightSearchProps) {
    return (
        <div
            className="rounded-xl p-6 shadow-xl ring-1 ring-slate-900/5 sm:p-8"
            style={{ backgroundColor: backgroundColor || '#ffffff' }}
        >
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 lg:items-end lg:gap-4">

                {/* Origin */}
                <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-slate-500">From</Label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <Input placeholder="Origin City" className="pl-9" />
                    </div>
                </div>

                {/* Destination */}
                <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-slate-500">To</Label>
                    <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Destination or Package"
                            className="pl-9"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery?.(e.target.value)}
                        />
                    </div>
                </div>

                {/* Departure */}
                <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-slate-500">Depart</Label>
                    <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <Input type="date" className="pl-9" />
                    </div>
                </div>

                {/* Passengers */}
                <div className="space-y-2">
                    <Label className="text-xs font-semibold uppercase text-slate-500">Passengers</Label>
                    <div className="relative">
                        <Users className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <Input type="number" min={1} defaultValue={1} className="pl-9" />
                    </div>
                </div>

                {/* Search Button */}
                <div className="pt-2 lg:pt-0">
                    <Button
                        className="w-full lg:h-10"
                        style={{ backgroundColor: color, color: backgroundColor }}
                    >
                        <Search className="mr-2 h-4 w-4" />
                        Search
                    </Button>
                </div>
            </div>
        </div>
    );
}
