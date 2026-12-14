import { RadioGroup } from "@/components/ui/RadioGroup";
import type { Dictionary } from "@/dictionaries";
import { BEDROOMS, STAY_TYPES, type StayFilters } from "@/lib/search-criteria";
import { AmenitiesFilter } from "./AmenitiesFilter";

interface MoreFiltersProps {
  text: Dictionary["results"]["filters"];
  featureNames: Dictionary["stay"]["features"];
  value: StayFilters;
  onChange: (changes: StayFilters) => void;
}

export function MoreFilters({ text, featureNames, value, onChange }: MoreFiltersProps) {
  return (
    <>
      <RadioGroup
        label={text.type}
        value={value.type}
        onChange={(type) => onChange({ type })}
        options={[
          { value: undefined, label: text.any },
          ...STAY_TYPES.map((type) => ({ value: type, label: text.types[type] })),
        ]}
      />
      <RadioGroup
        label={text.bedrooms}
        value={value.bedrooms}
        onChange={(bedrooms) => onChange({ bedrooms })}
        options={[
          { value: undefined, label: text.any },
          ...BEDROOMS.map((bedrooms) => ({ value: bedrooms, label: `${bedrooms}+` })),
        ]}
      />
      <AmenitiesFilter
        label={text.amenities}
        names={featureNames}
        value={value.amenities ?? []}
        onChange={(amenities) => onChange({ amenities })}
      />
    </>
  );
}
