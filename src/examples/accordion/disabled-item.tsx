import {
  AccordionItem,
  AccordionItemContent,
  AccordionItemTrigger,
  AccordionRoot,
} from "hygge-ui/accordion";

export function AccordionDisabledItemExample() {
  const itemsWithDisabled = [
    { value: "a", title: "First Item", text: "Some value 1..." },
    { value: "b", title: "Second Item", text: "Some value 2..." },
    {
      value: "c",
      title: "Third Item",
      text: "Some value 3...",
      disabled: true,
    },
  ];

  return (
    <AccordionRoot>
      {itemsWithDisabled.map((item) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          disabled={item.disabled}
        >
          <AccordionItemTrigger>{item.title}</AccordionItemTrigger>
          <AccordionItemContent>{item.text}</AccordionItemContent>
        </AccordionItem>
      ))}
    </AccordionRoot>
  );
}
