import { Button } from "hygge-ui/button";
import { useIsMounted } from "app/hooks/use-is-mounted";
import { useTheme } from "next-themes";
import { LuMoon, LuSun } from "react-icons/lu";

export function ToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useIsMounted();

  if (isMounted) {
    return (
      <Button
        variant="ghost"
        onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      >
        {resolvedTheme === "light" ? <LuSun size={16} /> : <LuMoon size={16} />}
      </Button>
    );
  }

  return <div className="size-8.5" />;
}
