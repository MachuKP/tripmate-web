import { RadioGroup } from "@/components/ui/RadioGroup";
import type { Dictionary } from "@/dictionaries";
import { fill } from "@/lib/format";
import { RATINGS, type Rating } from "@/lib/search-criteria";

interface RatingFilterProps {
  text: Dictionary["results"]["filters"];
  value?: Rating;
  onChange: (rating: Rating | undefined) => void;
}

export function RatingFilter({ text, value, onChange }: RatingFilterProps) {
  return (
    <RadioGroup
      label={text.rating}
      value={value}
      onChange={onChange}
      options={[
        { value: undefined, label: text.any },
        ...RATINGS.map((rating) => ({ value: rating, label: fill(text.atLeast, { value: String(rating) }) })),
      ]}
    />
  );
}
