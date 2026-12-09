import {
  CarouselControl,
  CarouselIndicators,
  CarouselItem,
  CarouselItemGroup,
  CarouselNextTrigger,
  CarouselPrevTrigger,
  CarouselRoot,
} from "hygge-ui/carousel";
import { Text } from "hygge-ui/text";
import { LuClock } from "react-icons/lu";

export function CarouselAutoplayExample() {
  const images = [
    { src: "https://picsum.photos/seed/1/500/300", alt: "Nature landscape" },
    { src: "https://picsum.photos/seed/2/500/300", alt: "City skyline" },
    { src: "https://picsum.photos/seed/3/500/300", alt: "Mountain view" },
    { src: "https://picsum.photos/seed/4/500/300", alt: "Ocean sunset" },
    { src: "https://picsum.photos/seed/5/500/300", alt: "Forest path" },
  ];

  return (
    <CarouselRoot autoplay={{ delay: 2000 }} slideCount={images.length}>
      <Text className="inline-flex items-center gap-2">
        <LuClock size={16} /> {"autoplay={{ delay: 2000 }}"} or{" "}
        {"autoplay={true}"}
      </Text>
      <CarouselItemGroup>
        {images.map((image, index) => (
          <CarouselItem key={index} index={index}>
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselItemGroup>
      <CarouselControl>
        <CarouselPrevTrigger />
        <CarouselIndicators />
        <CarouselNextTrigger />
      </CarouselControl>
    </CarouselRoot>
  );
}
