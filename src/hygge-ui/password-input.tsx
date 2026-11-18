import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { Input } from "./input";
import { Button } from "./button";

type Props = {
  label?: React.ReactNode;
  size?: "sm" | "lg" | "xl" | "xs" | "md" | null | undefined;
} & ArkPasswordInput.RootProps;

export function PasswordInput(props: Props) {
  const { label, size, ...rest } = props;

  return (
    <ArkPasswordInput.Root {...rest}>
      {label ? (
        <ArkPasswordInput.Label className="text-fg-default text-sm/6 font-semibold">
          {label}
        </ArkPasswordInput.Label>
      ) : null}
      <ArkPasswordInput.Control className="relative">
        <ArkPasswordInput.Input asChild>
          <Input size={size} />
        </ArkPasswordInput.Input>
        <ArkPasswordInput.VisibilityTrigger asChild>
          <Button
            size="xs"
            variant="ghost"
            className="absolute top-1/2 right-2 -translate-y-1/2"
          >
            <ArkPasswordInput.Indicator fallback={<LuEyeOff size={16} />}>
              <LuEye size={16} />
            </ArkPasswordInput.Indicator>
          </Button>
        </ArkPasswordInput.VisibilityTrigger>
      </ArkPasswordInput.Control>
    </ArkPasswordInput.Root>
  );
}
