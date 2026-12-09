import { Button } from "hygge-ui/button";
import { LuArrowRight, LuMail } from "react-icons/lu";

export function ButtonIconExample() {
  return (
    <div className="flex gap-2">
      <Button variant="solid">
        <LuMail size={16} />
        Email
      </Button>
      <Button variant="outline">
        Call us <LuArrowRight size={16} />
      </Button>
    </div>
  );
}
