"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BedDouble, Building2, MapPin, Search, Wallet } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories, locations } from "@/lib/data";

const locationOptions = Array.from(new Set(locations.map((l) => l.name)));
const budgetOptions = ["₦50M - ₦150M", "₦150M - ₦500M", "₦500M - ₦1B", "₦1B+"];
const bedroomOptions = ["1", "2", "3", "4", "5+"];

const fieldTriggerClass =
  "h-14 w-full rounded-lg border-none bg-transparent px-3 text-sm font-medium text-on-surface focus:ring-0 data-[placeholder]:text-on-surface-variant";

export function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [budget, setBudget] = useState("");
  const [bedrooms, setBedrooms] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (propertyType) params.set("type", propertyType);
    if (budget) params.set("budget", budget);
    if (bedrooms) params.set("beds", bedrooms);

    router.push(`/?${params.toString()}#properties`, { scroll: false });
    requestAnimationFrame(() => {
      document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <div className="w-full rounded-2xl bg-white/95 p-3 shadow-2xl backdrop-blur-sm sm:p-4">
      <div className="grid grid-cols-1 divide-y divide-outline-variant/40 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-[1.1fr_1.1fr_1fr_0.8fr_auto]">
        <div className="flex items-center gap-2 px-2 sm:px-3">
          <MapPin className="hidden h-5 w-5 shrink-0 text-primary sm:block" />
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger className={fieldTriggerClass}>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {locationOptions.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 px-2 sm:px-3">
          <Building2 className="hidden h-5 w-5 shrink-0 text-primary sm:block" />
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger className={fieldTriggerClass}>
              <SelectValue placeholder="Property Type" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 px-2 sm:px-3">
          <Wallet className="hidden h-5 w-5 shrink-0 text-primary sm:block" />
          <Select value={budget} onValueChange={setBudget}>
            <SelectTrigger className={fieldTriggerClass}>
              <SelectValue placeholder="Budget" />
            </SelectTrigger>
            <SelectContent>
              {budgetOptions.map((range) => (
                <SelectItem key={range} value={range}>
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 px-2 sm:px-3">
          <BedDouble className="hidden h-5 w-5 shrink-0 text-primary sm:block" />
          <Select value={bedrooms} onValueChange={setBedrooms}>
            <SelectTrigger className={fieldTriggerClass}>
              <SelectValue placeholder="Beds" />
            </SelectTrigger>
            <SelectContent>
              {bedroomOptions.map((count) => (
                <SelectItem key={count} value={count}>
                  {count}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center p-2 sm:p-2.5 lg:pl-2">
          <button
            type="button"
            onClick={handleSearch}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold tracking-wide text-primary-foreground transition-all hover:bg-primary/90 active:scale-95 lg:h-full"
          >
            <Search className="h-4.5 w-4.5" />
            <span className="lg:hidden">Search Properties</span>
          </button>
        </div>
      </div>
    </div>
  );
}
