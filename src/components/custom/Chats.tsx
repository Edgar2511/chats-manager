import { memo } from "react";
import { CustomTabs, Pagination, SortDropdown } from ".";
import { ChatsList } from "./ChatsList";
import { useUnit } from "effector-react";
import { $activeStatus, $ticketStats, setActiveStatus } from "../../model";

export const Chats = memo(() => {
  const [activeStatus, ticketStats, onStatusChange] = useUnit([
    $activeStatus,
    $ticketStats,
    setActiveStatus,
  ]);

  const tabs = [
    { id: 0, title: `All (${ticketStats.total})`, status: 'all' as const },
    { id: 1, title: `Open (${ticketStats.open})`, status: 'open' as const },
    { id: 2, title: `Pending (${ticketStats.pending})`, status: 'pending' as const },
    { id: 3, title: `Answered (${ticketStats.answered})`, status: 'answered' as const },
    { id: 4, title: `Closed (${ticketStats.closed})`, status: 'closed' as const },
  ];

  const activeTabId = tabs.find(tab => tab.status === activeStatus)?.id || 0;

  return (
    <div className="flex flex-col gap-6 w-full items-start">
      <span className="font-medium text-xl">Chats</span>
      <CustomTabs
        activeId={activeTabId}
        onChange={(id) => {
          const tab = tabs.find(t => t.id === id);
          if (tab) {
            onStatusChange(tab.status);
          }
        }}
        tabs={tabs}
        size="md"
      />
      <SortDropdown />
      <ChatsList />
      <div className='w-fit m-auto'>
        <Pagination />
      </div>
    </div>
  );
});
