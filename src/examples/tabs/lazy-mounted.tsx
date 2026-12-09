import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "hygge-ui/tabs";
import { useEffect, useState } from "react";

function TickValue() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setValue((v) => v + 1);
    }, 1000);
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return <span>{value}</span>;
}

export function TabsLazyMountedExample() {
  return (
    <TabsRoot lazyMount unmountOnExit defaultValue="tab-1">
      <TabsList>
        <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab-2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab-3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab-1">
        Tab 1: Content <TickValue />
      </TabsContent>
      <TabsContent value="tab-2">
        Tab 2: Content <TickValue />
      </TabsContent>
      <TabsContent value="tab-3">
        Tab 3: Content <TickValue />
      </TabsContent>
    </TabsRoot>
  );
}
