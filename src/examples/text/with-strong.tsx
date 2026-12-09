import { Strong, Text } from "hygge-ui/text";

export function TextWithStrongExample() {
  return (
    <Text>
      Deleting your account is permanent, and{" "}
      <Strong>your account data cannot be recovered</Strong>.
    </Text>
  );
}
