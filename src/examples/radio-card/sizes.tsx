import { RadioCard, RadioCardGroup } from "hygge-ui/radio-card";

export function RadioCardSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <RadioCardGroup size="xs" defaultValue="nextjs" label="size - xs">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup size="sm" defaultValue="nextjs" label="size - sm">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup size="md" defaultValue="nextjs" label="size - md">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup size="lg" defaultValue="nextjs" label="size - lg">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup size="xl" defaultValue="nextjs" label="size - xl">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
    </div>
  );
}
