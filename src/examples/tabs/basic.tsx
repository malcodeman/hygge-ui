import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "hygge-ui/tabs";
import { LuFolder, LuSquareCheck, LuUser } from "react-icons/lu";

export function TabsBasicExample() {
  return (
    <TabsRoot defaultValue="members">
      <TabsList>
        <TabsTrigger value="members">
          <LuUser size={16} />
          Members
        </TabsTrigger>
        <TabsTrigger value="projects">
          <LuFolder size={16} />
          Projects
        </TabsTrigger>
        <TabsTrigger value="settings">
          <LuSquareCheck size={16} />
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="members">Manage your team members</TabsContent>
      <TabsContent value="projects">Manage your projects</TabsContent>
      <TabsContent value="settings">
        Manage your tasks for freelancers
      </TabsContent>
    </TabsRoot>
  );
}
