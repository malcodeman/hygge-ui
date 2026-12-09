import { RadioCard, RadioCardGroup } from "hygge-ui/radio-card";

export function RadioCardBasicExample() {
  return (
    <RadioCardGroup label="Select a framework">
      <RadioCard value="nextjs" label="Next.js" />
      <RadioCard value="vite" label="Vite" />
      <RadioCard value="astro" label="Astro" />
    </RadioCardGroup>
  );
}
