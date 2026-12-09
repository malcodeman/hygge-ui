import {
  CollapsibleContent,
  CollapsibleContext,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "hygge-ui/collapsible";
import { Button } from "hygge-ui/button";

export function CollapsiblePartialHeightExample() {
  return (
    <CollapsibleRoot collapsedHeight="100px">
      <CollapsibleContent>
        <p>
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
          faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
          pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
          tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
          Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
          hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent
          per conubia nostra inceptos himenaeos.
        </p>
        <p className="mt-2">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
          faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi
          pretium tellus duis convallis. Tempus leo eu aenean sed diam urna
          tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
          Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut
          hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent
          per conubia nostra inceptos himenaeos.
        </p>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <Button variant="outline" className="mt-2">
          <CollapsibleContext>
            {(collapsible) => (collapsible.open ? "Show Less" : "Show More")}
          </CollapsibleContext>
        </Button>
      </CollapsibleTrigger>
    </CollapsibleRoot>
  );
}
