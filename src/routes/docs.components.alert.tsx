import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { AlertBasicExample } from "examples/alert/basic";
import alertBasicCode from "examples/alert/basic?raw";
import { AlertDescriptionExample } from "examples/alert/description";
import alertDescriptionCode from "examples/alert/description?raw";
import { AlertStatusExample } from "examples/alert/status";
import alertStatusCode from "examples/alert/status?raw";

export const Route = createFileRoute("/docs/components/alert")({
  component: AlertPage,
  head: () => ({
    meta: [
      {
        title: "Alert | Hygge UI",
      },
    ],
  }),
});

function AlertPage() {
  return (
    <>
      <PageHeader
        title="Alert"
        description="Used to communicate a state that affects a system, feature or page."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/alert.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<AlertBasicExample />}
        code={alertBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Description
      </Heading>
      <Text className="mb-2">
        Use the <Code>description</Code> prop to provide additional context to
        the alert.
      </Text>
      <PagePreviewCodeTabs
        preview={<AlertDescriptionExample />}
        code={alertDescriptionCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Status
      </Heading>
      <Text className="mb-2">
        Change the status of the alerts by passing the <Code>status</Code> prop.
        This affects the color scheme and icon used. Alert supports{" "}
        <Code>error</Code>, <Code>success</Code>, <Code>warning</Code>, and{" "}
        <Code>info</Code> statuses.
      </Text>
      <PagePreviewCodeTabs
        preview={<AlertStatusExample />}
        code={alertStatusCode}
      />
    </>
  );
}
