import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { ToastBasicExample } from "examples/toast/basic";
import toastBasicCode from "examples/toast/basic?raw";

export const Route = createFileRoute("/docs/components/toast")({
  component: ToastPage,
  head: () => ({
    meta: [
      {
        title: "Toast | Hygge UI",
      },
    ],
  }),
});

function ToastPage() {
  return (
    <>
      <PageHeader
        title="Toast"
        description="Used to display a temporary message to the user."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/toast.tsx"
        className="mb-2"
      />
      <PagePreviewCodeTabs
        preview={<ToastBasicExample />}
        code={toastBasicCode}
      />
    </>
  );
}
