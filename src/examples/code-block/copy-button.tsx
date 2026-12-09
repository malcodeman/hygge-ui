import { CodeBlock } from "hygge-ui/code-block";

export function CodeBlockCopyButtonExample() {
  return (
    <CodeBlock
      code={`<div class="container">
  <h1>Hello, world!</h1>
</div>`}
      language="html"
      copyButton
    />
  );
}
