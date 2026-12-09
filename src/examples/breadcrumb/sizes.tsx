import { Breadcrumb } from "hygge-ui/breadcrumb";

export function BreadcrumbSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <Breadcrumb
        size="sm"
        items={[
          { title: "Docs", url: "docs/components/breadcrumb#" },
          { title: "Components", url: "docs/components/breadcrumb#" },
          { title: "Props", url: "docs/components/breadcrumb#" },
        ]}
      />
      <Breadcrumb
        size="md"
        items={[
          { title: "Docs", url: "docs/components/breadcrumb#" },
          { title: "Components", url: "docs/components/breadcrumb#" },
          { title: "Props", url: "docs/components/breadcrumb#" },
        ]}
      />
      <Breadcrumb
        size="lg"
        items={[
          { title: "Docs", url: "docs/components/breadcrumb#" },
          { title: "Components", url: "docs/components/breadcrumb#" },
          { title: "Props", url: "docs/components/breadcrumb#" },
        ]}
      />
    </div>
  );
}
