import { TabsList, TabsRoot, TabsTrigger } from "hygge-ui/tabs";
import { LuFolder, LuSquareCheck, LuUser } from "react-icons/lu";

export function TabsDisabledTabExample() {
  return (
    <TabsRoot defaultValue="members">
      <TabsList>
        <TabsTrigger value="members">
          <LuUser size={16} />
          Members
        </TabsTrigger>
        <TabsTrigger disabled value="projects">
          <LuFolder size={16} />
          Projects
        </TabsTrigger>
        <TabsTrigger value="settings">
          <LuSquareCheck size={16} />
          Settings
        </TabsTrigger>
      </TabsList>
    </TabsRoot>
  );
}
