import { useEffect, useState } from "react";
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "hygge-ui/collapsible";
import { Button } from "hygge-ui/button";
import { Text } from "hygge-ui/text";

export function CollapsibleHideModeExample() {
  return (
    <CollapsibleRoot defaultOpen hideMode="activity">
      <div className="flex flex-col items-start gap-3">
        <CollapsibleTrigger asChild>
          <Button size="sm" variant="outline">
            Toggle content
          </Button>
        </CollapsibleTrigger>
        <Text>
          Collapse this for a few seconds, then reopen it. The counter pauses
          while collapsed and resumes from where it stopped.
        </Text>
        <CollapsibleContent className="w-full">
          <div className="border-border-default rounded-md border p-4">
            <EffectCounter />
          </div>
        </CollapsibleContent>
      </div>
    </CollapsibleRoot>
  );
}

function EffectCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCount((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return <Text className="text-fg-default">Effect ticks: {count}</Text>;
}
