import { Breadcrumb } from "hygge-ui/breadcrumb";
import { LuHouse, LuShirt } from "react-icons/lu";

export function BreadcrumbIconExample() {
  return (
    <Breadcrumb
      items={[
        {
          title: (
            <>
              <LuHouse />
              Home
            </>
          ),
          url: "docs/components/breadcrumb#",
        },
        {
          title: (
            <>
              <LuShirt />
              Men Wear
            </>
          ),
          url: "docs/components/breadcrumb#",
        },
        { title: "Trousers" },
      ]}
    />
  );
}
