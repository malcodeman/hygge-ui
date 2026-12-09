import { Breadcrumb } from "hygge-ui/breadcrumb";

export function BreadcrumbBasicExample() {
  return (
    <Breadcrumb
      items={[
        { title: "Docs", url: "docs/components/breadcrumb#" },
        { title: "Components", url: "docs/components/breadcrumb#" },
        { title: "Props", url: "docs/components/breadcrumb#" },
      ]}
    />
  );
}
