import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { ToastBasicExample } from "examples/toast/basic";
import toastBasicCode from "examples/toast/basic?raw";
import { ToastClosableExample } from "examples/toast/closable";
import toastClosableCode from "examples/toast/closable?raw";
import { ToastExternalCloseExample } from "examples/toast/external-close";
import toastExternalCloseCode from "examples/toast/external-close?raw";
import { ToastTypesExample } from "examples/toast/types";
import toastTypesCode from "examples/toast/types?raw";
import { ToastWithActionExample } from "examples/toast/with-action";
import toastWithActionCode from "examples/toast/with-action?raw";
import { ToastPersistentExample } from "examples/toast/persistent";
import toastPersistentCode from "examples/toast/persistent?raw";
import { ToastPromiseExample } from "examples/toast/promise";
import toastPromiseCode from "examples/toast/promise?raw";
import { ToastUpdateExample } from "examples/toast/update";
import toastUpdateCode from "examples/toast/update?raw";
import { ToastDurationExample } from "examples/toast/duration";
import toastDurationCode from "examples/toast/duration?raw";
import { ToastPauseAndPlayExample } from "examples/toast/pause-and-play";
import toastPauseAndPlayCode from "examples/toast/pause-and-play?raw";
import { ToastLifecycleExample } from "examples/toast/lifecycle";
import toastLifecycleCode from "examples/toast/lifecycle?raw";
import { ToastMaxExample } from "examples/toast/max";
import toastMaxCode from "examples/toast/max?raw";
import { ToastPlacementExample } from "examples/toast/placement";
import toastPlacementCode from "examples/toast/placement?raw";
import { ToastOverlapExample } from "examples/toast/overlap";
import toastOverlapCode from "examples/toast/overlap?raw";
import { ToastPageIdleExample } from "examples/toast/page-idle";
import toastPageIdleCode from "examples/toast/page-idle?raw";
import { ToastOffsetExample } from "examples/toast/offset";
import toastOffsetCode from "examples/toast/offset?raw";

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
        verified
      />
      <PagePreviewCodeTabs
        preview={<ToastBasicExample />}
        code={toastBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Closable Toast
      </Heading>
      <Text className="mb-2">
        Set <Code>closable</Code> to <Code>true</Code> to show a close button on
        the toast.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastClosableExample />}
        code={toastClosableCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        External Close
      </Heading>
      <Text className="mb-2">
        Use <Code>toaster.dismiss(id)</Code> to close a toast by its id, or{" "}
        <Code>toaster.dismiss()</Code> to close all of them.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastExternalCloseExample />}
        code={toastExternalCloseCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Types
      </Heading>
      <Text className="mb-2">
        Use the <Code>type</Code> option to show a success, error, warning or
        info toast.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastTypesExample />}
        code={toastTypesCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        With Action
      </Heading>
      <Text className="mb-2">
        Use the <Code>action</Code> option to add an action button. Clicking it
        also closes the toast.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastWithActionExample />}
        code={toastWithActionCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Persistent Toast
      </Heading>
      <Text className="mb-2">
        A toast with <Code>type: "loading"</Code> stays on screen until you
        update or close it.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastPersistentExample />}
        code={toastPersistentCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Promise
      </Heading>
      <Text className="mb-2">
        Use <Code>toaster.promise</Code> to show a toast that follows a promise.
        Set the title and description for the loading, success and error states.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastPromiseExample />}
        code={toastPromiseCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Update
      </Heading>
      <Text className="mb-2">
        Use <Code>toaster.update(id, options)</Code> to change a toast that is
        already on screen.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastUpdateExample />}
        code={toastUpdateCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Custom Duration
      </Heading>
      <Text className="mb-2">
        Use the <Code>duration</Code> option to set how long the toast stays, in
        milliseconds.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastDurationExample />}
        code={toastDurationCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Pause and Play
      </Heading>
      <Text className="mb-2">
        Use <Code>toaster.pause(id)</Code> and <Code>toaster.resume(id)</Code>{" "}
        to stop and restart the timer. A paused toast doesn't close, and
        resuming uses the time that was left.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastPauseAndPlayExample />}
        code={toastPauseAndPlayCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Lifecycle
      </Heading>
      <Text className="mb-2">
        Use <Code>onStatusChange</Code> to listen for changes to the toast's
        status.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastLifecycleExample />}
        code={toastLifecycleCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Maximum Visible Toasts
      </Heading>
      <Text className="mb-2">
        Set <Code>max</Code> in <Code>createToaster</Code> to limit how many
        toasts show at once. The rest wait in a queue until one closes.
      </Text>
      <PagePreviewCodeTabs preview={<ToastMaxExample />} code={toastMaxCode} />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Placement
      </Heading>
      <Text className="mb-2">
        Set <Code>placement</Code> in <Code>createToaster</Code> to choose where
        toasts show. Pass the toaster to{" "}
        <Code>{"<Toaster toaster={...} />"}</Code> to render it.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastPlacementExample />}
        code={toastPlacementCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Overlapping Toasts
      </Heading>
      <Text className="mb-2">
        Set <Code>overlap</Code> in <Code>createToaster</Code> to stack toasts
        on top of each other. Hovering the stack expands it.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastOverlapExample />}
        code={toastOverlapCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Page Idle Behavior
      </Heading>
      <Text className="mb-2">
        Set <Code>pauseOnPageIdle</Code> in <Code>createToaster</Code> to pause
        timers while the page is idle or hidden.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastPageIdleExample />}
        code={toastPageIdleCode}
      />
      <Heading level={3} size="lg" className="mt-6 mb-2">
        Offset
      </Heading>
      <Text className="mb-2">
        Set <Code>offsets</Code> in <Code>createToaster</Code> to change the
        distance from the edges of the screen. Pass one value for every edge, or
        an object with <Code>top</Code>, <Code>right</Code>, <Code>bottom</Code>{" "}
        and <Code>left</Code>.
      </Text>
      <PagePreviewCodeTabs
        preview={<ToastOffsetExample />}
        code={toastOffsetCode}
      />
    </>
  );
}
