import { RadioCard, RadioCardGroup } from "hygge-ui/radio-card";
import { LuArrowRight, LuCircleOff, LuLock } from "react-icons/lu";

export function RadioCardIconExample() {
  return (
    <RadioCardGroup label="Select a permission">
      <RadioCard
        icon={<LuArrowRight />}
        value="allow"
        label="Allow"
        description="This user can access the system"
      />
      <RadioCard
        icon={<LuCircleOff />}
        value="deny"
        label="Deny"
        description="This user will be denied access to the system"
      />
      <RadioCard
        icon={<LuLock />}
        value="lock"
        label="Lock"
        description="This user will be locked out of the system"
      />
    </RadioCardGroup>
  );
}
