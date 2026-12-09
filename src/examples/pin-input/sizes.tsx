import { PinInput } from "hygge-ui/pin-input";

export function PinInputSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <PinInput size="xs" />
      <PinInput size="sm" />
      <PinInput size="md" />
      <PinInput size="lg" />
      <PinInput size="xl" />
    </div>
  );
}
