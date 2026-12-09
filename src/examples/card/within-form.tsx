import { Button } from "hygge-ui/button";
import { Card, CardBody, CardFooter, CardHeader } from "hygge-ui/card";
import { Field } from "hygge-ui/field";
import { Heading } from "hygge-ui/heading";
import { Input } from "hygge-ui/input";
import { Text } from "hygge-ui/text";

export function CardWithinFormExample() {
  return (
    <Card className="max-w-xs">
      <CardHeader>
        <Heading level={5}>Sign up</Heading>
        <Text>Fill in the form below to create an account.</Text>
      </CardHeader>
      <CardBody className="gap-2">
        <Field label="First Name">
          <Input />
        </Field>
        <Field label="Last Name">
          <Input />
        </Field>
      </CardBody>
      <CardFooter className="justify-end">
        <Button variant="ghost">Cancel</Button>
        <Button>Sign up</Button>
      </CardFooter>
    </Card>
  );
}
