import { CodeBlock } from "hygge-ui/code-block";

export function CodeBlockBasicExample() {
  return (
    <CodeBlock
      code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
      language="html"
    />
  );
}
