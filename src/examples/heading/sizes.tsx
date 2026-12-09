import { Heading } from "hygge-ui/heading";

export function HeadingSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Heading size="sm">Heading (sm)</Heading>
      <Heading size="base">Heading (base)</Heading>
      <Heading size="lg">Heading (lg)</Heading>
      <Heading size="xl">Heading (xl)</Heading>
      <Heading size="2xl">Heading (2xl)</Heading>
      <Heading size="3xl">Heading (3xl)</Heading>
      <Heading size="4xl">Heading (4xl)</Heading>
      <Heading size="5xl">Heading (5xl)</Heading>
      <Heading size="6xl">Heading (6xl)</Heading>
    </div>
  );
}
