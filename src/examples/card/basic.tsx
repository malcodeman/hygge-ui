import { Avatar } from "hygge-ui/avatar";
import { Button } from "hygge-ui/button";
import { Card, CardBody, CardFooter } from "hygge-ui/card";
import { Heading } from "hygge-ui/heading";
import { Text } from "hygge-ui/text";

export function CardBasicExample() {
  return (
    <Card className="max-w-xs">
      <CardBody className="gap-2">
        <Avatar
          src="https://picsum.photos/200/300"
          alt="Nue Camp"
          size="lg"
          square
        />
        <Heading level={5}>Nue Camp</Heading>
        <Text>
          This is the card body. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit. Curabitur nec odio vel dui euismod fermentum.
          Curabitur nec odio vel dui euismod fermentum.
        </Text>
      </CardBody>
      <CardFooter className="justify-end">
        <Button variant="outline">View</Button>
        <Button>Join</Button>
      </CardFooter>
    </Card>
  );
}
