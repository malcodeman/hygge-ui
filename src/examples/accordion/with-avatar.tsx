import {
  AccordionItem,
  AccordionItemContent,
  AccordionItemTrigger,
  AccordionRoot,
} from "hygge-ui/accordion";
import { Avatar } from "hygge-ui/avatar";

export function AccordionWithAvatarExample() {
  const itemsWithAvatars = [
    { value: "alex", name: "Alex", src: "https://i.pravatar.cc/300?img=1" },
    { value: "benji", name: "Benji", src: "https://i.pravatar.cc/300?img=2" },
    {
      value: "charlie",
      name: "Charlie",
      src: "https://i.pravatar.cc/300?img=3",
    },
  ];

  return (
    <AccordionRoot>
      {itemsWithAvatars.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionItemTrigger>
            <div className="flex items-center gap-3">
              <Avatar src={item.src} alt={item.name} />
              <span>{item.name}</span>
            </div>
          </AccordionItemTrigger>
          <AccordionItemContent>
            This is some detailed information about {item.name}.
          </AccordionItemContent>
        </AccordionItem>
      ))}
    </AccordionRoot>
  );
}
