import { OptionPill } from "@/components/ui/OptionPill";
import { FEATURES, type Feature } from "@/lib/search-criteria";

interface AmenitiesFilterProps {
  label: string;
  names: Record<Feature, string>;
  value: Feature[];
  onChange: (amenities: Feature[]) => void;
}

export function AmenitiesFilter({ label, names, value, onChange }: AmenitiesFilterProps) {
  function toggle(feature: Feature) {
    onChange(value.includes(feature) ? value.filter((item) => item !== feature) : [...value, feature]);
  }

  return (
    <fieldset>
      <legend className="mb-2 font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {FEATURES.map((feature) => (
          <OptionPill
            key={feature}
            type="checkbox"
            name={feature}
            label={names[feature]}
            isChecked={value.includes(feature)}
            onChange={() => toggle(feature)}
          />
        ))}
      </div>
    </fieldset>
  );
}
