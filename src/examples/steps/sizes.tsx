import { Button } from "hygge-ui/button";
import {
  StepsCompletedContent,
  StepsContent,
  StepsItem,
  StepsList,
  StepsNextTrigger,
  StepsPrevTrigger,
  StepsRoot,
} from "hygge-ui/steps";

export function StepsSizesExample() {
  return (
    <div className="flex flex-col gap-2">
      <StepsRoot size="xs" count={3}>
        <StepsList>
          <StepsItem index={0} title="Step 1" />
          <StepsItem index={1} title="Step 2" />
          <StepsItem index={2} title="Step 3" />
        </StepsList>
        <StepsContent index={0}>Step 1 description</StepsContent>
        <StepsContent index={1}>Step 2 description</StepsContent>
        <StepsContent index={2}>Step 3 description</StepsContent>
        <StepsCompletedContent>All steps are complete!</StepsCompletedContent>
        <div className="flex gap-2">
          <StepsPrevTrigger asChild>
            <Button variant="outline" size="sm">
              Prev
            </Button>
          </StepsPrevTrigger>
          <StepsNextTrigger asChild>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </StepsNextTrigger>
        </div>
      </StepsRoot>
      <StepsRoot size="sm" count={3}>
        <StepsList>
          <StepsItem index={0} title="Step 1" />
          <StepsItem index={1} title="Step 2" />
          <StepsItem index={2} title="Step 3" />
        </StepsList>
        <StepsContent index={0}>Step 1 description</StepsContent>
        <StepsContent index={1}>Step 2 description</StepsContent>
        <StepsContent index={2}>Step 3 description</StepsContent>
        <StepsCompletedContent>All steps are complete!</StepsCompletedContent>
        <div className="flex gap-2">
          <StepsPrevTrigger asChild>
            <Button variant="outline" size="sm">
              Prev
            </Button>
          </StepsPrevTrigger>
          <StepsNextTrigger asChild>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </StepsNextTrigger>
        </div>
      </StepsRoot>
      <StepsRoot size="md" count={3}>
        <StepsList>
          <StepsItem index={0} title="Step 1" />
          <StepsItem index={1} title="Step 2" />
          <StepsItem index={2} title="Step 3" />
        </StepsList>
        <StepsContent index={0}>Step 1 description</StepsContent>
        <StepsContent index={1}>Step 2 description</StepsContent>
        <StepsContent index={2}>Step 3 description</StepsContent>
        <StepsCompletedContent>All steps are complete!</StepsCompletedContent>
        <div className="flex gap-2">
          <StepsPrevTrigger asChild>
            <Button variant="outline" size="sm">
              Prev
            </Button>
          </StepsPrevTrigger>
          <StepsNextTrigger asChild>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </StepsNextTrigger>
        </div>
      </StepsRoot>
      <StepsRoot size="lg" count={3}>
        <StepsList>
          <StepsItem index={0} title="Step 1" />
          <StepsItem index={1} title="Step 2" />
          <StepsItem index={2} title="Step 3" />
        </StepsList>
        <StepsContent index={0}>Step 1 description</StepsContent>
        <StepsContent index={1}>Step 2 description</StepsContent>
        <StepsContent index={2}>Step 3 description</StepsContent>
        <StepsCompletedContent>All steps are complete!</StepsCompletedContent>
        <div className="flex gap-2">
          <StepsPrevTrigger asChild>
            <Button variant="outline" size="sm">
              Prev
            </Button>
          </StepsPrevTrigger>
          <StepsNextTrigger asChild>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </StepsNextTrigger>
        </div>
      </StepsRoot>
    </div>
  );
}
