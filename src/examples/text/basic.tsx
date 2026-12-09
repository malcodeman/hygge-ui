import { Strong, Text, TextLink } from "hygge-ui/text";

export function TextBasicExample() {
  return (
    <Text>
      This feature is only available to users on the{" "}
      <Strong>Business Plan</Strong>. To upgrade, visit your{" "}
      <TextLink href="#">billing settings</TextLink>.
    </Text>
  );
}
