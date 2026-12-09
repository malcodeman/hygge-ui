import { Avatar } from "hygge-ui/avatar";
import { Rating } from "hygge-ui/rating";
import { Text } from "hygge-ui/text";

export function RatingTestimonialExample() {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Rating count={5} defaultValue={5} readOnly colorPalette="orange" />
      <Text className="text-fg-default">
        Amer is a great software engineer. He is very professional and
        knowledgeable.
      </Text>
      <div className="flex items-center gap-2">
        <Avatar
          src="https://randomuser.me/api/portraits/men/70.jpg"
          size="md"
        />
        <div>
          <Text className="text-fg-default">Matthew Jones</Text>
          <Text>CTO, Company</Text>
        </div>
      </div>
    </div>
  );
}
