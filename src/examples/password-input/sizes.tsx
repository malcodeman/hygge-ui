import { PasswordInput } from "hygge-ui/password-input";

export function PasswordInputSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <PasswordInput size="xs" />
      <PasswordInput size="sm" />
      <PasswordInput size="md" />
      <PasswordInput size="lg" />
      <PasswordInput size="xl" />
    </div>
  );
}
