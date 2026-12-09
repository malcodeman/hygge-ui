import {
  CarouselControl,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselItemGroup,
  CarouselNextTrigger,
  CarouselPrevTrigger,
  CarouselRoot,
} from "hygge-ui/carousel";

export function CarouselThumbnailIndicatorsExample() {
  const images = [
    { src: "https://picsum.photos/seed/1/500/300", alt: "Nature landscape" },
    { src: "https://picsum.photos/seed/2/500/300", alt: "City skyline" },
    { src: "https://picsum.photos/seed/3/500/300", alt: "Mountain view" },
    { src: "https://picsum.photos/seed/4/500/300", alt: "Ocean sunset" },
    { src: "https://picsum.photos/seed/5/500/300", alt: "Forest path" },
  ];

  return (
    <CarouselRoot slideCount={images.length}>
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
        <CarouselIndicatorGroup>
          {images.map((item, index) => (
            <CarouselIndicator
              key={index}
              index={index}
              className="data-current:outline-2 data-current:outline-current"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="aspect-video w-20 object-cover"
              />
            </CarouselIndicator>
          ))}
        </CarouselIndicatorGroup>
        <CarouselNextTrigger />
      </CarouselControl>
    </CarouselRoot>
  );
}
