import { Heading } from "hygge-ui/heading";
import { Code, Text } from "hygge-ui/text";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "app/components/page-header";
import { PagePreviewCodeTabs } from "app/components/page-preview-code-tabs";
import { AvatarBasicExample } from "examples/avatar/basic";
import avatarBasicCode from "examples/avatar/basic?raw";
import { AvatarSizesExample } from "examples/avatar/sizes";
import avatarSizesCode from "examples/avatar/sizes?raw";
import { AvatarWithInitialsExample } from "examples/avatar/with-initials";
import avatarWithInitialsCode from "examples/avatar/with-initials?raw";
import { AvatarSquareAvatarsExample } from "examples/avatar/square-avatars";
import avatarSquareAvatarsCode from "examples/avatar/square-avatars?raw";
import { AvatarAvatarGroupsExample } from "examples/avatar/avatar-groups";
import avatarAvatarGroupsCode from "examples/avatar/avatar-groups?raw";
import { AvatarPersonaExample } from "examples/avatar/persona";
import avatarPersonaCode from "examples/avatar/persona?raw";

export const Route = createFileRoute("/docs/components/avatar")({
  component: AvatarPage,
  head: () => ({
    meta: [
      {
        title: "Avatar | Hygge UI",
      },
    ],
  }),
});

function AvatarPage() {
  return (
    <>
      <PageHeader
        title="Avatar"
        description="Used to represent user profile picture or initials."
        githubLink="https://github.com/malcodeman/hygge-ui/blob/main/src/hygge-ui/avatar.tsx"
        className="mb-2"
        verified
      />
      <PagePreviewCodeTabs
        preview={<AvatarBasicExample />}
        code={avatarBasicCode}
      />
      <Heading level={2} className="mt-10 mb-2">
        Examples
      </Heading>
      <Heading level={3} size="lg" className="mb-2">
        Sizes
      </Heading>
      <Text className="mb-2">
        Use the <Code>size</Code> prop to change the size of the avatar.
      </Text>
      <PagePreviewCodeTabs
        preview={<AvatarSizesExample />}
        code={avatarSizesCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        With Initials
      </Heading>
      <Text className="mb-2">
        Use the <Code>initials</Code> prop to render an avatar with initials.
      </Text>
      <PagePreviewCodeTabs
        preview={<AvatarWithInitialsExample />}
        code={avatarWithInitialsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Square Avatars
      </Heading>
      <Text className="mb-2">
        Use the <Code>square</Code> prop to render a square avatar.
      </Text>
      <PagePreviewCodeTabs
        preview={<AvatarSquareAvatarsExample />}
        code={avatarSquareAvatarsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Avatar Groups
      </Heading>
      <Text className="mb-2">
        Use utility classes to overlap a list of avatars and style them as a
        group.
      </Text>
      <PagePreviewCodeTabs
        preview={<AvatarAvatarGroupsExample />}
        code={avatarAvatarGroupsCode}
      />
      <Heading level={3} size="lg" className="mt-10 mb-2">
        Persona
      </Heading>
      <Text className="mb-2">
        Here&apos;s an example of how to use the <Code>Avatar</Code> component
        to display a user persona.
      </Text>
      <PagePreviewCodeTabs
        preview={<AvatarPersonaExample />}
        code={avatarPersonaCode}
      />
    </>
  );
}
