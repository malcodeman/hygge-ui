import { CodeBlock } from "hygge-ui/code-block";
import { Text } from "hygge-ui/text";

export function CodeBlockSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <div>
        <Text>size - xs</Text>
        <CodeBlock
          size="xs"
          code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
          language="html"
        />
      </div>
      <div>
        <Text>size - sm</Text>
        <CodeBlock
          size="sm"
          code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
          language="html"
        />
      </div>
      <div>
        <Text>size - md</Text>
        <CodeBlock
          size="md"
          code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
          language="html"
        />
      </div>
      <div>
        <Text>size - lg</Text>
        <CodeBlock
          size="lg"
          code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
          language="html"
        />
      </div>
      <div>
        <Text>size - xl</Text>
        <CodeBlock
          size="xl"
          code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
          language="html"
        />
      </div>
    </div>
  );
}
