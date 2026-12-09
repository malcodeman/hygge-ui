import { Breadcrumb } from "hygge-ui/breadcrumb";

export function BreadcrumbVariantExample() {
  return (
    <div className="flex flex-col gap-2">
      <Breadcrumb
        items={[
          { title: "Docs", url: "docs/components/breadcrumb#" },
          { title: "Components", url: "docs/components/breadcrumb#" },
          { title: "Props", url: "docs/components/breadcrumb#" },
        ]}
      />
      <Breadcrumb
        variant="underline"
        items={[
          { title: "Docs", url: "docs/components/breadcrumb#" },
          { title: "Components", url: "docs/components/breadcrumb#" },
          { title: "Props", url: "docs/components/breadcrumb#" },
        ]}
      />
    </div>
  );
}
