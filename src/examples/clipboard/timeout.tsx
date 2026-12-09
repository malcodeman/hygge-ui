import { Clipboard } from "hygge-ui/clipboard";

export function ClipboardTimeoutExample() {
  return <Clipboard value="https://www.hygge-ui.com" timeout={1000} />;
}
