import { TabsContent, TabsList, TabsRoot, TabsTrigger } from "hygge-ui/tabs";
import { LuFolder, LuSquareCheck, LuUser } from "react-icons/lu";

export function TabsVariantsExample() {
  return (
    <div className="flex flex-col gap-4">
      <TabsRoot variant="line" defaultValue="members">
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
      <TabsRoot variant="subtle" defaultValue="members">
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
      <TabsRoot variant="plain" defaultValue="members">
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
    </div>
  );
}
