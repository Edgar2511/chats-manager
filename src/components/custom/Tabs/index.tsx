import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";


interface CustomTabsProps {
  activeId: number;
  tabs: {
    id: number;
    title: string;
    content?: React.ReactNode;
    disabled?: boolean;
  }[];
  onChange: (id: number) => void;
  size?: 'sm' | 'md'
}

export function CustomTabs({ activeId, tabs, onChange, size = 'sm' }: CustomTabsProps) {
  return (
    <Tabs
      value={String(activeId)}
      onValueChange={(value) => onChange(Number(value))}
      
    >
      <TabsList className="bg-transparent flex flex-row gap-2">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={String(tab.id)}
            style={{ boxShadow: "none", fontSize: size === 'md' ? 20 : 16 }}
            disabled={tab.disabled}
            className="cursor-pointer px-3 py-4 border-none rounded-md shadow-none data-[state=active]:bg-[#ECECEC] data-[state=active]:font-bold data-[state=active]:text-black"
          >
            {tab.title}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map(
        (tab) =>
          tab.content && (
            <TabsContent key={tab.id} value={String(tab.id)}>
              {tab.content}
            </TabsContent>
          )
      )}
    </Tabs>
  );
}
