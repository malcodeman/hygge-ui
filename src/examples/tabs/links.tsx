import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "hygge-ui/tabs";

export function TabsLinksExample() {
  return (
    <TabsRoot defaultValue="members">
      <TabsList>
        <TabsTrigger value="members" asChild>
          <a href="#members">Members</a>
        </TabsTrigger>
        <TabsTrigger value="projects" asChild>
          <a href="#projects">Projects</a>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="members">Manage your team members</TabsContent>
      <TabsContent value="projects">Manage your projects</TabsContent>
    </TabsRoot>
  );
}
