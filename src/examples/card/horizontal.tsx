import { Button } from "hygge-ui/button";
import { Card, CardBody, CardFooter } from "hygge-ui/card";
import { Heading } from "hygge-ui/heading";
import { Text } from "hygge-ui/text";

export function CardHorizontalExample() {
  return (
    <Card className="max-w-xl flex-row overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1667489022797-ab608913feeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw5fHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=800&q=60"
        alt="Caffe Latte"
        className="max-w-48 object-cover"
      />
      <div>
        <CardBody className="gap-2">
          <Heading level={5}>The perfect latte</Heading>
          <Text>
            Caffè latte is a coffee beverage of Italian origin made with
            espresso and steamed milk.
          </Text>
        </CardBody>
        <CardFooter>
          <Button>Buy Latte</Button>
        </CardFooter>
      </div>
    </Card>
  );
}
