import { RadioCard, RadioCardGroup } from "hygge-ui/radio-card";

export function RadioCardStatesExample() {
  return (
    <div className="flex flex-col gap-2">
      <RadioCardGroup disabled>
        <RadioCard value="nextjs" label="Next.js" description="Disabled" />
        <RadioCard value="vite" label="Vite" description="Disabled" />
      </RadioCardGroup>
      <RadioCardGroup disabled defaultValue="vite">
        <RadioCard value="nextjs" label="Next.js" description="Disabled" />
        <RadioCard value="vite" label="Vite" description="Disabled" />
      </RadioCardGroup>
      <RadioCardGroup readOnly>
        <RadioCard value="nextjs" label="Next.js" description="Readonly" />
        <RadioCard value="vite" label="Vite" description="Readonly" />
      </RadioCardGroup>
      <RadioCardGroup invalid>
        <RadioCard value="nextjs" label="Next.js" description="Invalid" />
        <RadioCard value="vite" label="Vite" description="Invalid" />
      </RadioCardGroup>
    </div>
  );
}
