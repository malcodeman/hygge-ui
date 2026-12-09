import { RadioCard, RadioCardGroup } from "hygge-ui/radio-card";

export function RadioCardColorsExample() {
  return (
    <div className="flex flex-col gap-2">
      <RadioCardGroup colorPalette="gray" defaultValue="nextjs">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup colorPalette="orange" defaultValue="nextjs">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup colorPalette="teal" defaultValue="nextjs">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup colorPalette="green" defaultValue="nextjs">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
      <RadioCardGroup colorPalette="red" defaultValue="nextjs">
        <RadioCard value="nextjs" label="Next.js" />
        <RadioCard value="vite" label="Vite" />
      </RadioCardGroup>
    </div>
  );
}
