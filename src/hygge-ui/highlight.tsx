import {
  Highlight as ArkHighlight,
  type HighlightProps,
} from "@ark-ui/react/highlight";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const highlightVariants = cva("rounded-sm p-1", {
  variants: {
    colorPalette: {
      gray: "text-fg-default bg-[#EFEEEC] dark:bg-[#232322]",
      orange: "bg-orange-subtle text-orange-fg",
      teal: "bg-[#ccfbf1] text-[#0c5d56] dark:bg-[#032726] dark:text-[#5eead4]",
      green: "bg-green-subtle text-green-fg",
      red: "bg-red-subtle text-red-fg",
    },
  },
  defaultVariants: {
    colorPalette: "gray",
  },
});

type Props = VariantProps<typeof highlightVariants> & HighlightProps;

export function Highlight(props: Props) {
  const { className, colorPalette, ...rest } = props;

  return (
    <ArkHighlight
      {...rest}
      className={cn(highlightVariants({ colorPalette }), className)}
    />
  );
}
