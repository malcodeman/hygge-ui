import { RadioCard, RadioCardGroup } from "hygge-ui/radio-card";

export function RadioCardDescriptionExample() {
  return (
    <RadioCardGroup label="Select a framework">
      <RadioCard value="nextjs" label="Nextjs" description="Best for apps" />
      <RadioCard value="vite" label="Vite" description="Best for SPAs" />
      <RadioCard
        value="astro"
        label="Astro"
        description="Best for static sites"
      />
    </RadioCardGroup>
  );
}
