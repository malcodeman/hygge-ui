import { Button } from "hygge-ui/button";
import { Heading } from "hygge-ui/heading";
import { Text } from "hygge-ui/text";
import { LuArrowRight } from "react-icons/lu";

export function HeadingCompositionExample() {
  return (
    <div>
      <Heading size="2xl">Modern payments for Stores</Heading>
      <Text className="mb-2">
        PayMe helps startups get paid by anyone, anywhere in the world
      </Text>
      <Button>
        Create account <LuArrowRight size={16} />
      </Button>
    </div>
  );
}
